import { Button, Photo } from "./ui";

type Props = {
  /** center: 中央揃え（TOP）/ split: 左に文、右にボタン（探すページ・個人ページ） */
  layout?: "center" | "split";
  /** 説明文。個人ページでは「◯◯さんの…」に差し替える */
  note?: string;
  /** split のとき、問い合わせボタンの上に並べる「アドバイザーを探す」を、濃い青にするか白にするか */
  tone?: "ocean" | "white";
  /**
   * split のとき、右側のボタンを差し替える（個人ページ: その人の相談フォームと活動のリンク）。
   * 先頭を目立つボタンにし、残りは枠線のボタンにする。外部サイトは新しいタブで開く。
   */
  actions?: { href: string; label: string; brand?: "instagram" }[];
  /** actions の上に添える見出し（例: 「石田さんの活動について」） */
  actionsTitle?: string;
};

/** Instagram のブランドカラー（グラデーション） */
const INSTAGRAM =
  "bg-[linear-gradient(45deg,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)] shadow-[0_4px_14px_rgba(188,24,136,0.3)] transition-[filter] hover:brightness-110";

/** ページ下部の問い合わせ導線。夕焼けの空港の写真に、見出しとボタンを重ねる */
export default function ContactBanner({
  layout = "center",
  note = "世界へ踏み出すあなたと、留学アドバイザーとの新しい出会いを。",
  tone = "ocean",
  actions,
  actionsTitle,
}: Props) {
  const contactHref = "mailto:contact@example.com";
  const center = layout === "center";
  return (
    <section id="contact" className="relative scroll-mt-6 overflow-hidden bg-ocean-deep text-white">
      <Photo
        src="/images/airport-sunset.webp"
        className="!absolute inset-0"
        position={center ? "center 88%" : "center 86%"}
        sizes="100vw"
      />
      <div
        className={`absolute inset-0 ${
          center
            ? "bg-gradient-to-b from-[#16306b]/55 via-[#16306b]/20 to-transparent"
            : "bg-gradient-to-r from-[#122a63]/75 via-[#16306b]/35 to-transparent"
        }`}
      />
      {center ? (
        <div data-reveal="stagger" className="relative mx-auto max-w-[1100px] px-6 pb-24 pt-14 text-center md:pb-28 md:pt-16">
          <h2 className="font-serif text-[clamp(1.45rem,3.5vw,2.75rem)] font-medium tracking-[0.1em] drop-shadow-[0_1px_10px_rgba(10,30,80,0.45)]">
            この人に、
            <br className="sm:hidden" />
            留学の相談をしませんか。
          </h2>
          <p className="mt-4 font-serif text-[13px] tracking-[0.1em] text-white/95 drop-shadow-[0_1px_6px_rgba(10,30,80,0.5)] md:text-[17px]">
            {note}
          </p>
          <Button
            href={contactHref}
            variant="white"
            className="mt-8 w-full rounded-[4px] shadow-[0_4px_18px_rgba(10,30,80,0.25)] sm:w-auto sm:min-w-[300px]"
          >
            お問い合わせに進む
          </Button>
        </div>
      ) : (
        <div className="relative mx-auto flex max-w-[1360px] flex-col gap-7 px-6 py-12 md:px-14 lg:flex-row lg:items-center lg:justify-between lg:py-[clamp(64px,6.5vw,96px)]">
          <div data-reveal="stagger">
            <h2 className="font-serif text-[clamp(1.45rem,3.2vw,2.5rem)] font-medium leading-[1.5] tracking-[0.1em] drop-shadow-[0_1px_10px_rgba(10,30,80,0.45)]">
              この人に、
              <br className="sm:hidden" />
              留学の相談をしませんか。
            </h2>
            <p className="mt-3 text-[13px] tracking-wider text-white/95 drop-shadow-[0_1px_6px_rgba(10,30,80,0.5)] md:text-[15px]">
              {note}
            </p>
          </div>
          {actions ? (
            <div data-reveal="stagger" className="flex shrink-0 flex-col gap-3 lg:min-w-[320px]">
              {actionsTitle && (
                <p className="font-serif text-[14px] font-bold tracking-[0.12em] drop-shadow-[0_1px_6px_rgba(10,30,80,0.5)]">
                  {actionsTitle}
                </p>
              )}
              {actions.map((a, i) => (
                <Button
                  key={a.href}
                  href={a.href}
                  variant={i === 0 ? "white" : a.brand === "instagram" ? "ocean" : "outline-light"}
                  size={i === 0 ? "md" : "sm"}
                  className={`w-full rounded-[4px] backdrop-blur-[2px] ${i === 0 ? "shadow-[0_4px_18px_rgba(10,30,80,0.25)]" : ""} ${
                    a.brand === "instagram" ? INSTAGRAM : ""
                  }`}
                >
                  {a.label}
                </Button>
              ))}
            </div>
          ) : (
          <div data-reveal="stagger" className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
            <Button
              href="/advisors"
              variant={tone === "ocean" ? "ocean" : "white"}
              className="w-full rounded-[4px] shadow-[0_4px_18px_rgba(10,30,80,0.25)] sm:w-auto lg:min-w-[280px]"
            >
              アドバイザーを探す
            </Button>
            <Button
              href={contactHref}
              variant={tone === "ocean" ? "white" : "outline-light"}
              className="w-full rounded-[4px] sm:w-auto lg:min-w-[280px]"
            >
              お問い合わせに進む
            </Button>
          </div>
          )}
        </div>
      )}
    </section>
  );
}
