/** 自动生成的 lec-space/ui 图标，来源与许可见 icons.json。 */
import { useId } from 'react';
import { IconBase, type IconProps } from '../../IconBase.js';

export function LecUiIcon(props: IconProps) {
  const id = useId();
  return (
    <IconBase fill={"none"} viewBox="0 0 1024 1024" {...props}>
      <defs>
        <linearGradient id={id + "-a"} x1={"512"} x2={"512"} y1={"0"} y2={"1024"} gradientUnits={"userSpaceOnUse"}>
          <stop offset={"0"} stopColor={"#fbfdff"} />
          <stop offset={"1"} stopColor={"#c1d4e9"} />
        </linearGradient>
        <linearGradient id={id + "-b"} x1={"96.75"} x2={"96.75"} y1={"29"} y2={"174"} gradientUnits={"userSpaceOnUse"}>
          <stop offset={"0"} stopColor={"#338beb"} />
          <stop offset={"1"} stopColor={"#164694"} />
        </linearGradient>
        <linearGradient id={id + "-c"} x1={"138"} x2={"138"} y1={"16.5"} y2={"58.5"} gradientUnits={"userSpaceOnUse"}>
          <stop offset={"0"} stopColor={"#82f2d6"} />
          <stop offset={"1"} stopColor={"#008776"} />
        </linearGradient>
      </defs>
      <rect width={"1024"} height={"1024"} fill={"url(#" + id + "-a)"} rx={"228"} />
      <rect width={"1018"} height={"1018"} x={"3"} y={"3"} stroke={"#145fb9"} strokeOpacity={".12"} strokeWidth={"6"} rx={"225"} />
      <path fill={"url(#" + id + "-b)"} d={"M22.5 54c0-6.3 3.6-11.7 9.45-13.95L57.9 30c5.7-2.25 11.1 1.8 11.1 7.65v65.1C69 120.6 79.65 132 96.75 132s27.75-11.4 27.75-29.25V84c0-6.6 5.4-12 12-12H159c6.6 0 12 5.4 12 12v18.75C171 144.6 141.6 174 96.75 174S22.5 144.6 22.5 102.75z"} transform={"translate(64 64)scale(4.66667)"} />
      <path fill={"url(#" + id + "-c)"} d={"M126 16.5h24c11.55 0 21 9.45 21 21s-9.45 21-21 21h-24c-11.55 0-21-9.45-21-21s9.45-21 21-21"} transform={"translate(64 64)scale(4.66667)"} />
    </IconBase>
  );
}
