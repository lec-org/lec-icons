/** 自动生成的 SSO 图标，来源与许可见 icons.json。 */
import { useId } from 'react';
import { IconBase, type IconProps } from '../../IconBase.js';

export function SsoIcon(props: IconProps) {
  const id = useId();
  return (
    <IconBase fill={"none"} viewBox="0 0 1024 1024" {...props}>
      <defs>
        <linearGradient id={id + "-a"} x1={"512"} x2={"512"} y1={"0"} y2={"1024"} gradientUnits={"userSpaceOnUse"}>
          <stop offset={"0"} stopColor={"#337db7"} />
          <stop offset={"1"} stopColor={"#184f82"} />
        </linearGradient>
      </defs>
      <rect width={"1024"} height={"1024"} fill={"url(#" + id + "-a)"} rx={"228"} />
      <path fill={"#b3dcfa"} d={"M490 247h220c46 0 76 31 76 76v376c0 46-31 78-77 78H566v-66h133q20 0 20-21V334q0-21-22-21H490Z"} />
      <path fill={"#f4faff"} fillRule={"evenodd"} d={"m302 300 212-92q28-12 28 18v480q0 21-21 31l-207 86q-36 14-36-23V342q0-31 24-42m160 212c-14 5-24 20-24 38 0 17 11 25 25 20 15-5 25-20 25-37s-11-26-26-21"} />
    </IconBase>
  );
}
