/** 自动生成的 Doc 图标，来源与许可见 icons.json。 */
import { useId } from 'react';
import { IconBase, type IconProps } from '../../IconBase.js';

export function DocIcon(props: IconProps) {
  const id = useId();
  return (
    <IconBase fill={"none"} viewBox="0 0 1024 1024" {...props}>
      <defs>
        <linearGradient id={id + "-a"} x1={"512"} x2={"512"} y1={"0"} y2={"1024"} gradientUnits={"userSpaceOnUse"}>
          <stop offset={"0"} stopColor={"#fffcf4"} />
          <stop offset={"1"} stopColor={"#eae5d4"} />
        </linearGradient>
      </defs>
      <rect width={"1024"} height={"1024"} fill={"url(#" + id + "-a)"} rx={"228"} />
      <rect width={"1018"} height={"1018"} x={"3"} y={"3"} stroke={"#8c7e5d"} strokeOpacity={".12"} strokeWidth={"6"} rx={"225"} />
      <path fill={"#5288b2"} d={"M510 709c81-77 161-95 254-137 22-10 40-22 58-36l-20 70c-3 14-15 28-30 35-87 39-168 49-257 107-12 8-20 4-19-4Z"} />
      <path fill={"#1a5e9a"} d={"M165 335c100-5 216 19 282 83 26 26 39 57 41 97l8 187c0 13-10 18-19 8-65-77-167-109-251-121-13-2-21-8-24-23l-49-212c-3-11 2-18 12-19"} />
      <path fill={"#297db6"} d={"m516 666-7-151c-2-42 9-78 36-113 61-79 179-129 299-153 13-3 21 3 15 18l-71 200c-9 27-24 44-50 59-77 41-153 64-210 144-5 7-12 6-12-4"} />
    </IconBase>
  );
}
