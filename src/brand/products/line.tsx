/** 自动生成的 Line 图标，来源与许可见 icons.json。 */
import { useId } from 'react';
import { IconBase, type IconProps } from '../../IconBase.js';

export function LineIcon(props: IconProps) {
  const id = useId();
  return (
    <IconBase fill={"none"} viewBox="0 0 1024 1024" {...props}>
      <defs>
        <linearGradient id={id + "-a"} x1={"512"} x2={"512"} y1={"0"} y2={"1024"} gradientUnits={"userSpaceOnUse"}>
          <stop offset={"0"} stopColor={"#255d93"} />
          <stop offset={"1"} stopColor={"#102d50"} />
        </linearGradient>
      </defs>
      <rect width={"1024"} height={"1024"} fill={"url(#" + id + "-a)"} rx={"228"} />
      <path fill={"#e8f5ff"} d={"M247 228c111 39 241 108 347 187 47 35 54 73 13 108-100 87-242 166-412 229-11 4-15-6-6-13 107-83 221-169 307-256 9-9 7-15-3-23-86-69-180-130-256-194-21-18-21-43-3-41Z"} />
      <path fill={"#80c6f6"} d={"M620 647h195q12 0 10 13l-8 41q-3 16-19 16H603q-12 0-9-13l8-41q3-16 18-16"} />
    </IconBase>
  );
}
