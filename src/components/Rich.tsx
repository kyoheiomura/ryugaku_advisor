/**
 * 本文の中の ==ここ== を、黄色のマーカーを引いた強調にする。
 * 本人の想いがこもった一文を目立たせるために使う。
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/==(.+?)==/g);
  return (
    <>
      {parts.map((s, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="marker font-medium text-ink">
            {s}
          </strong>
        ) : (
          s
        ),
      )}
    </>
  );
}

/** 本文から ==== を外した素の文（key や meta 用） */
export function plain(text: string) {
  return text.replace(/==(.+?)==/g, "$1");
}

/** 吹き出しの顔写真。文字列は横長の写真から切り抜く。{ square } は顔だけの正方形をそのまま使う */
export type Avatar = string | { src: string; square: true };

/**
 * 本人の言葉をそのまま載せる吹き出し。
 * 原稿で「」に入っている本人の発言だけを使い、言葉を作らない。
 */
export function Voice({
  text,
  name,
  avatar,
  compact = false,
}: {
  text: string;
  name: string;
  avatar?: Avatar;
  /** 狭いカードの中に置くとき（顔写真と文字を小さくする） */
  compact?: boolean;
}) {
  return (
    <figure className={`flex items-start ${compact ? "my-4 gap-2.5" : "my-6 gap-3 sm:gap-4"}`}>
      <div className={`flex shrink-0 flex-col items-center gap-1 pt-1 ${compact ? "w-[46px]" : "w-[60px]"}`}>
        <span
          aria-hidden
          className={`block rounded-full ${compact ? "h-11 w-11" : "h-14 w-14"} border-2 border-white bg-pill shadow-[0_2px_8px_rgba(15,63,140,0.2)]`}
          style={
            !avatar
              ? undefined
              : typeof avatar === "string"
                ? { backgroundImage: `url(${avatar})`, backgroundSize: "400% auto", backgroundPosition: "72% 0%" }
                : { backgroundImage: `url(${avatar.src})`, backgroundSize: "cover", backgroundPosition: "center" }
          }
        />
        <figcaption className="text-[11px] font-bold tracking-wider text-ocean">{name}</figcaption>
      </div>
      <blockquote
        className={`voice relative min-w-0 rounded-lg border border-ocean/25 font-serif font-medium tracking-[0.04em] text-ink ${
          compact
            ? "bg-pale px-4 py-3 text-[14px] leading-[1.85] [--voice-bg:var(--color-pale)]"
            : "bg-white px-5 py-4 text-[15px] leading-[1.9] shadow-[0_3px_14px_rgba(15,63,140,0.08)] lg:text-[16px]"
        }`}
      >
        <Rich text={text} />
      </blockquote>
    </figure>
  );
}
