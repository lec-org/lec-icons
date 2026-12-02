#import <Foundation/Foundation.h>
#import <CoreGraphics/CoreGraphics.h>
#import <ImageIO/ImageIO.h>
#import <math.h>

// LEC 自制 3D 表情自动精抠透明底工具（macOS 原生 CoreGraphics，零外部依赖）
// 功能：四边连通纯白背景抠图 + 反向去白边（Color Decontamination，深色模式无白边）+ 可选内孔清理 + 自适应宽高裁切
// 用法：由同目录 matte-3d.sh 自动编译调用，或手动编译：
//   clang -O2 -fobjc-arc -framework Foundation -framework CoreGraphics -framework ImageIO matte-3d.m -o matte-3d
//   ./matte-3d <input_path> <output_png_path> [targetHeight=128] [padRatio=0.06] [removeHoles=1]

static inline double bgDist(double r, double g, double b, double bgR, double bgG, double bgB) {
    double dr = r - bgR;
    double dg = g - bgG;
    double db = b - bgB;
    return sqrt(dr * dr + dg * dg + db * db);
}

int main(int argc, const char *argv[]) {
    @autoreleasepool {
        if (argc < 3) {
            fprintf(stderr, "Usage: %s <in> <out.png> [size=128] [padRatio=0.06] [removeHoles=1]\n", argv[0]);
            return 1;
        }
        NSString *inPath = [NSString stringWithUTF8String:argv[1]];
        NSString *outPath = [NSString stringWithUTF8String:argv[2]];
        int targetSize = argc >= 4 ? atoi(argv[3]) : 128;
        double padRatio = argc >= 5 ? atof(argv[4]) : 0.06;
        int removeHoles = argc >= 6 ? atoi(argv[5]) : 1;

        NSURL *inURL = [NSURL fileURLWithPath:inPath];
        CGImageSourceRef src = CGImageSourceCreateWithURL((__bridge CFURLRef)inURL, NULL);
        if (!src) {
            fprintf(stderr, "无法打开图片: %s\n", argv[1]);
            return 1;
        }
        CGImageRef cgImg = CGImageSourceCreateImageAtIndex(src, 0, NULL);
        CFRelease(src);
        if (!cgImg) {
            fprintf(stderr, "无法解码图片: %s\n", argv[1]);
            return 1;
        }

        size_t w = CGImageGetWidth(cgImg);
        size_t h = CGImageGetHeight(cgImg);
        size_t n = w * h;
        uint8_t *rgba = (uint8_t *)calloc(n * 4, 1);
        CGColorSpaceRef cs = CGColorSpaceCreateDeviceRGB();
        CGContextRef ctx = CGBitmapContextCreate(
            rgba, w, h, 8, w * 4, cs,
            kCGImageAlphaPremultipliedLast | kCGBitmapByteOrder32Big
        );
        CGContextDrawImage(ctx, CGRectMake(0, 0, w, h), cgImg);
        CGContextRelease(ctx);
        CGImageRelease(cgImg);

        // 采样四角均值作为参考背景色（要求生成原图为纯平白底 #FFFFFF）
        size_t pts[4][2] = {{2, 2}, {w - 3, 2}, {2, h - 3}, {w - 3, h - 3}};
        double bgR = 0, bgG = 0, bgB = 0;
        for (int k = 0; k < 4; k++) {
            size_t i = (pts[k][1] * w + pts[k][0]) * 4;
            bgR += rgba[i]; bgG += rgba[i + 1]; bgB += rgba[i + 2];
        }
        bgR /= 4.0; bgG /= 4.0; bgB /= 4.0;

        // 1. 四边连通 BFS 标记外部背景
        const double hardThresh = 24.0;
        const double softThresh = 82.0;

        uint8_t *isBg = (uint8_t *)calloc(n, 1);
        size_t *queue = (size_t *)malloc(n * sizeof(size_t));
        size_t qHead = 0, qTail = 0;

        #define TRY_ENQ(xx, yy) do { \
            size_t _idx = (yy) * w + (xx); \
            if (!isBg[_idx]) { \
                size_t _i = _idx * 4; \
                if (bgDist(rgba[_i], rgba[_i+1], rgba[_i+2], bgR, bgG, bgB) < hardThresh) { \
                    isBg[_idx] = 1; \
                    queue[qTail++] = _idx; \
                } \
            } \
        } while (0)

        for (size_t x = 0; x < w; x++) { TRY_ENQ(x, 0); TRY_ENQ(x, h - 1); }
        for (size_t y = 0; y < h; y++) { TRY_ENQ(0, y); TRY_ENQ(w - 1, y); }

        while (qHead < qTail) {
            size_t idx = queue[qHead++];
            size_t x = idx % w;
            size_t y = idx / w;
            if (x > 0) TRY_ENQ(x - 1, y);
            if (x + 1 < w) TRY_ENQ(x + 1, y);
            if (y > 0) TRY_ENQ(x, y - 1);
            if (y + 1 < h) TRY_ENQ(x, y + 1);
        }

        // 2. 可选清理字母内部封闭白洞（如 O/D/P 内部）；带纯白文字的小黄脸举牌必须传 removeHoles=0
        if (removeHoles) {
            for (size_t idx = 0; idx < n; idx++) {
                if (isBg[idx]) continue;
                size_t i = idx * 4;
                double r = rgba[i], g = rgba[i + 1], b = rgba[i + 2];
                double mx = fmax(r, fmax(g, b));
                double mn = fmin(r, fmin(g, b));
                if (bgDist(r, g, b, bgR, bgG, bgB) < 20.0 && (mx - mn) < 12.0) {
                    isBg[idx] = 1;
                }
            }
        }

        // 3. 标记紧邻透明背景的 3px 边缘带，做平滑抗锯齿与反向去白边
        uint8_t *nearBg = (uint8_t *)calloc(n, 1);
        for (size_t y = 0; y < h; y++) {
            for (size_t x = 0; x < w; x++) {
                size_t idx = y * w + x;
                if (isBg[idx]) continue;
                int touch = 0;
                for (int dy = -3; dy <= 3 && !touch; dy++) {
                    long ny = (long)y + dy;
                    if (ny < 0 || ny >= (long)h) continue;
                    for (int dx = -3; dx <= 3; dx++) {
                        long nx = (long)x + dx;
                        if (nx < 0 || nx >= (long)w) continue;
                        if (isBg[(size_t)ny * w + (size_t)nx]) {
                            touch = 1;
                            break;
                        }
                    }
                }
                if (touch) nearBg[idx] = 1;
            }
        }

        uint8_t *outRgba = (uint8_t *)calloc(n * 4, 1);
        long minX = (long)w, minY = (long)h, maxX = -1, maxY = -1;

        for (size_t y = 0; y < h; y++) {
            for (size_t x = 0; x < w; x++) {
                size_t idx = y * w + x;
                size_t i = idx * 4;
                if (isBg[idx]) continue;

                double r = rgba[i], g = rgba[i + 1], b = rgba[i + 2];
                double a = 1.0;
                double fr = r, fg = g, fb = b;

                if (nearBg[idx]) {
                    double d = bgDist(r, g, b, bgR, bgG, bgB);
                    if (d < softThresh) {
                        a = (d - hardThresh) / (softThresh - hardThresh);
                        if (a < 0.0) a = 0.0;
                        if (a > 1.0) a = 1.0;
                        if (a > 0.04) {
                            fr = fmin(255.0, fmax(0.0, (r - (1.0 - a) * bgR) / a));
                            fg = fmin(255.0, fmax(0.0, (g - (1.0 - a) * bgG) / a));
                            fb = fmin(255.0, fmax(0.0, (b - (1.0 - a) * bgB) / a));
                        } else {
                            a = 0.0;
                        }
                    }
                }

                outRgba[i] = (uint8_t)llround(fr * a);
                outRgba[i + 1] = (uint8_t)llround(fg * a);
                outRgba[i + 2] = (uint8_t)llround(fb * a);
                outRgba[i + 3] = (uint8_t)llround(a * 255.0);

                if (a > 0.18) {
                    if ((long)x < minX) minX = (long)x;
                    if ((long)y < minY) minY = (long)y;
                    if ((long)x > maxX) maxX = (long)x;
                    if ((long)y > maxY) maxY = (long)y;
                }
            }
        }

        free(rgba); free(isBg); free(nearBg); free(queue);
        if (maxX < minX || maxY < minY) {
            fprintf(stderr, "抠图后前景为空: %s\n", argv[1]);
            free(outRgba); CGColorSpaceRelease(cs);
            return 1;
        }

        CGContextRef mCtx = CGBitmapContextCreate(
            outRgba, w, h, 8, w * 4, cs,
            kCGImageAlphaPremultipliedLast | kCGBitmapByteOrder32Big
        );
        CGImageRef matted = CGBitmapContextCreateImage(mCtx);
        CGContextRelease(mCtx);

        size_t cropW = (size_t)(maxX - minX + 1);
        size_t cropH = (size_t)(maxY - minY + 1);
        CGImageRef cropped = CGImageCreateWithImageInRect(matted, CGRectMake(minX, minY, cropW, cropH));
        CGImageRelease(matted);
        free(outRgba);

        // 接近正方形用 1:1；较宽单词保持字高一致、宽度自适应（上限 2.6x）
        double aspect = (double)cropW / (double)cropH;
        int outH = targetSize;
        int outW = aspect > 1.18 ? (int)llround((double)targetSize * fmin(aspect, 2.60)) : targetSize;

        double innerW = (double)outW * (1.0 - padRatio * 2.0);
        double innerH = (double)outH * (1.0 - padRatio * 2.0);
        double scale = fmin(innerW / (double)cropW, innerH / (double)cropH);
        double drawW = (double)cropW * scale;
        double drawH = (double)cropH * scale;
        double drawX = ((double)outW - drawW) / 2.0;
        double drawY = ((double)outH - drawH) / 2.0;

        uint8_t *finalBuf = (uint8_t *)calloc((size_t)outW * (size_t)outH * 4, 1);
        CGContextRef outCtx = CGBitmapContextCreate(
            finalBuf, (size_t)outW, (size_t)outH, 8, (size_t)outW * 4, cs,
            kCGImageAlphaPremultipliedLast | kCGBitmapByteOrder32Big
        );
        CGContextSetInterpolationQuality(outCtx, kCGInterpolationHigh);
        CGContextDrawImage(outCtx, CGRectMake(drawX, drawY, drawW, drawH), cropped);
        CGImageRef finalImg = CGBitmapContextCreateImage(outCtx);
        CGContextRelease(outCtx);
        CGImageRelease(cropped);
        free(finalBuf);
        CGColorSpaceRelease(cs);

        NSURL *outURL = [NSURL fileURLWithPath:outPath];
        [[NSFileManager defaultManager] createDirectoryAtURL:[outURL URLByDeletingLastPathComponent]
                                 withIntermediateDirectories:YES attributes:nil error:nil];
        CGImageDestinationRef dest = CGImageDestinationCreateWithURL((__bridge CFURLRef)outURL, CFSTR("public.png"), 1, NULL);
        if (!dest) {
            fprintf(stderr, "无法创建输出文件: %s\n", argv[2]);
            CGImageRelease(finalImg);
            return 1;
        }
        CGImageDestinationAddImage(dest, finalImg, NULL);
        BOOL ok = CGImageDestinationFinalize(dest);
        CFRelease(dest);
        CGImageRelease(finalImg);
        if (!ok) {
            fprintf(stderr, "写入 PNG 失败: %s\n", argv[2]);
            return 1;
        }
        printf("OK %dx%d crop=%zux%zu -> %s\n", outW, outH, cropW, cropH, argv[2]);
        return 0;
    }
}
