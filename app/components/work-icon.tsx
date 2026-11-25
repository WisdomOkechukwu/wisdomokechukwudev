import Image from "next/image";
import type { highlights } from "../portfolio";

export function WorkIcon({ kind }: { kind: (typeof highlights)[number]["icon"] }) {
  return <div className={`work-art art-${kind}`} aria-hidden="true">
    <Image src={`/work/${kind}.webp`} alt="" width={640} height={480} unoptimized/>
  </div>;
}
