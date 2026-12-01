/** 自动生成的 Orbit 图标，来源与许可见 icons.json。 */
import { useId } from 'react';
import { IconBase, type IconProps } from '../../IconBase.js';

export function OrbitIcon(props: IconProps) {
  const id = useId();
  return (
    <IconBase fill={"none"} viewBox="0 0 1024 1024" {...props}>
      <defs>
        <linearGradient id={id + "-a"} x1={"512"} x2={"512"} y1={"0"} y2={"1024"} gradientUnits={"userSpaceOnUse"}>
          <stop offset={"0"} stopColor={"#f2f7fc"} />
          <stop offset={"1"} stopColor={"#ccdfef"} />
        </linearGradient>
      </defs>
      <rect width={"1024"} height={"1024"} fill={"url(#" + id + "-a)"} rx={"228"} />
      <rect width={"1018"} height={"1018"} x={"3"} y={"3"} stroke={"#1a5e9a"} strokeOpacity={".12"} strokeWidth={"6"} rx={"225"} />
      <path fill={"#1a5e9a"} d={"M671 285c-58-3-138 19-227 66-145 76-257 186-273 277-18 97 72 157 199 145 151-13 320-119 423-246 40-50 63-98 66-130 0-9-6-8-10-2-39 59-93 117-160 170-116 91-255 150-364 149-67-1-96-26-89-65 14-70 110-169 231-236 64-36 132-63 192-70 29-3 39-57 12-58"} />
      <circle cx={"778"} cy={"304"} r={"63"} fill={"#428bcd"} />
    </IconBase>
  );
}
