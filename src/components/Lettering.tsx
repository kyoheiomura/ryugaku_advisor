import type React from "react";
import Image from "next/image";
import type { Lettering as LetteringData } from "@/lib/advisors";

/**
 * ヒーローの見出し。筆ペンの書き文字（画像）を、上の行→下の行の順に書き出す。
 * 同じ画像を2枚重ね、行の間を通る斜めの線で切り分けている。読み上げ・検索用にテキストも持たせる。
 * 幅は className で、--ar（画像の縦横比）を使って指定する。
 */
export default function Lettering({
  lt,
  text,
  className = "",
  delays = ["0.3s", "1.25s"],
  sizes = "(min-width: 1024px) 50vw, 86vw",
}: {
  lt: LetteringData;
  text: string;
  className?: string;
  delays?: [string, string];
  sizes?: string;
}) {
  const [l, r] = lt.split;
  const lines = [
    { clip: `polygon(0 0, 100% 0, 100% ${r}%, 0 ${l}%)`, delay: delays[0], pos: "" },
    { clip: `polygon(0 ${l}%, 100% ${r}%, 100% 100%, 0 100%)`, delay: delays[1], pos: "absolute inset-0" },
  ];
  return (
    <h1 className={`relative ${className}`} style={{ "--ar": (lt.width / lt.height).toFixed(3) } as React.CSSProperties}>
      <span className="sr-only">{text}</span>
      {lines.map((line, i) => (
        <span key={i} className={`block ${line.pos}`} style={{ clipPath: line.clip }}>
          <Image
            src={lt.src}
            alt=""
            width={lt.width}
            height={lt.height}
            priority
            quality={90}
            sizes={sizes}
            className="write-img h-auto w-full drop-shadow-[0_2px_12px_rgba(12,52,120,0.45)]"
            style={{ "--wd": line.delay } as React.CSSProperties}
          />
        </span>
      ))}
    </h1>
  );
}
