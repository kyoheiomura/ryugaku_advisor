import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Disclosure, DisclosureButton, DisclosurePanel } from "@/components/Disclosure";
import Footer from "@/components/Footer";
import ContactBanner from "@/components/ContactBanner";
import Header from "@/components/Header";
import Lettering from "@/components/Lettering";
import { type Avatar, Rich, Voice } from "@/components/Rich";
import { Button, Photo } from "@/components/ui";
import { getAdvisor, advisors, type Advisor } from "@/lib/advisors";

export const instant = false;

export function generateStaticParams() {
  return advisors.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/advisors/[id]">): Promise<Metadata> {
  const { id } = await params;
  const p = getAdvisor(id);
  if (!p) return {};
  return {
    title: `${p.name}（${p.badge}）`,
    description: `${p.heroCatch.join("")}${p.heroSub}`,
  };
}

function Lines({ lines, flow = false }: { lines: string[]; flow?: boolean }) {
  return (
    <>
      {lines.map((l) => (
        <span key={l} className={flow ? "lg:block" : "block"}>
          {l}
        </span>
      ))}
    </>
  );
}

function Heading({ no, children }: { no: string; children: React.ReactNode }) {
  return (
    <div className="flex items-end gap-3">
      <h2 className="flex shrink-0 items-baseline gap-3 border-b border-ocean/50 pb-1 font-serif text-[15px] font-bold tracking-[0.1em] text-ocean">
        <span className="text-[18px] font-medium">{no}</span>
        <span>{children}</span>
      </h2>
      <span data-reveal="line" className="mb-px h-px flex-1 bg-line" />
    </div>
  );
}

function Title({ lines, large = false }: { lines: string[]; large?: boolean }) {
  return (
    <p
      className={`mt-4 font-serif font-bold leading-[1.55] tracking-[0.06em] text-ink ${
        large ? "text-[23px] lg:text-[clamp(1.4rem,2.1vw,1.85rem)]" : "text-[20px] lg:text-[clamp(1.1rem,1.5vw,1.375rem)]"
      }`}
    >
      <Lines lines={lines} />
    </p>
  );
}

/** 本文（1要素＝1段落） */
function Body({ paras }: { paras: string[] }) {
  return (
    <>
      {paras.map((t) => (
        <p key={t} className="mt-3 text-sm leading-[1.95] text-ink/85 lg:text-[13.5px]">
          <Rich text={t} />
        </p>
      ))}
    </>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-ocean/35 bg-pale px-4 py-1 text-[12px] font-medium tracking-wider text-ocean">
      {children}
    </span>
  );
}

/** 06 の見出し。資格（国家資格・検定など）がない人は「得意な相談」の章にする */
function skillsLabel(p: Advisor) {
  return p.licenses.length > 0 ? "保有資格・スキル" : "得意な相談";
}

function toc(p: Advisor) {
  return [
    { no: "01", label: "この人について", href: "#about" },
    { no: "02", label: "仕事に懸ける想い", href: "#passion" },
    { no: "03", label: "これまでの歩み", href: "#story" },
    { no: "04", label: "得意なこと・こだわり", href: "#strength" },
    { no: "05", label: "サポートへの想い", href: "#support" },
    { no: "06", label: skillsLabel(p), href: "#skills" },
    { no: "07", label: "これから目指すもの", href: "#future" },
  ];
}

/** 06 のチェック付きの一覧 */
function CheckList({ items }: { items: string[] }) {
  return (
    <ul data-reveal="stagger" className="mt-4 border border-line bg-white px-4">
      {items.map((l) => (
        <li
          key={l}
          className="flex items-center gap-4 border-b border-line py-2.5 font-serif text-[15px] tracking-[0.06em] last:border-0 lg:text-[14px]"
        >
          <svg viewBox="0 0 18 18" className="h-[17px] w-[17px] shrink-0" aria-hidden>
            <rect width="18" height="18" rx="2" className="fill-ocean" />
            <path d="M4.500 9.300l3 3 6-6.800" fill="none" stroke="#fff" strokeWidth="1.8" />
          </svg>
          {l}
        </li>
      ))}
    </ul>
  );
}

/** ヒーローに並べる基本情報（経験年数・拠点・得意な国） */
function Facts({ p, className = "" }: { p: Advisor; className?: string }) {
  const items = [
    {
      label: "経験年数",
      value: `${p.years}年`,
      icon: (
        <>
          <rect x="3" y="5" width="18" height="16" rx="1.500" />
          <path d="M3 10h18M8 2.500v5M16 2.500v5" />
        </>
      ),
    },
    {
      label: "拠点",
      value: p.region,
      icon: (
        <>
          <path d="M12 22s7-7.200 7-12.500a7 7 0 1 0-14 0C5 14.800 12 22 12 22Z" />
          <circle cx="12" cy="9.500" r="2.500" />
        </>
      ),
    },
    {
      label: "得意な国",
      value: p.destinations,
      icon: (
        <>
          <circle cx="12" cy="12" r="9.500" />
          <path d="M2.500 12h19M12 2.500c3 2.800 4.500 6 4.500 9.500s-1.500 6.700-4.500 9.500c-3-2.800-4.500-6-4.500-9.500S9 5.300 12 2.500Z" />
        </>
      ),
    },
  ];
  return (
    <dl className={`grid grid-cols-2 gap-x-5 gap-y-4 text-ink lg:flex lg:gap-0 ${className}`}>
      {items.map((it, i) => (
        <div
          key={it.label}
          className={`flex items-center gap-3 ${i === 2 ? "col-span-2" : ""} ${i > 0 ? "lg:ml-5 lg:border-l lg:border-ink/25 lg:pl-5" : ""}`}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-ocean" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            {it.icon}
          </svg>
          <div>
            <dt className="text-[11px] font-medium leading-tight tracking-wider">{it.label}</dt>
            <dd className="font-serif text-[15px] font-bold leading-snug tracking-[0.06em]">{it.value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

/**
 * 想いを語る章（02・05・07）の続き。読まれずに終わらないよう、アコーディオンにせず最初から見せる。
 * 見た目は DisclosurePanel の中身とそろえる。
 */
function OpenPanel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mt-6 border-t-2 border-ocean bg-pale px-4 py-6 sm:px-7 lg:py-8 ${className}`}>{children}</div>;
}

/** 想いを3つ並べるカード（PC は横に3列、スマホは縦に積む） */
function ThoughtCards({
  items,
  label,
  san,
  avatar,
}: {
  items: { title: string; text: (string | { voice: string })[]; voice?: string }[];
  label?: (i: number) => string;
  san: string;
  avatar?: Avatar;
}) {
  return (
    <ol data-reveal="stagger" className="grid gap-4 lg:grid-cols-3 lg:gap-5">
      {items.map((it, i) => (
        <li
          key={it.title}
          className="flex flex-col rounded-md bg-white px-5 pb-6 pt-5 shadow-[0_2px_12px_rgba(15,63,140,0.07)] lg:px-6"
        >
          {label && (
            <span className="font-serif text-[12px] font-bold tracking-[0.16em] text-accent">{label(i)}</span>
          )}
          <p className="mt-1 border-b border-line pb-3 font-serif text-[16px] font-bold leading-[1.6] tracking-[0.05em] text-ocean">
            {it.title}
          </p>
          {it.voice && <Voice text={it.voice} name={san} avatar={avatar} compact />}
          <div className={`text-[13.5px] leading-[1.95] text-ink/85 ${it.voice ? "" : "mt-4"}`}>
            <div className="space-y-2.5">
              {it.text.map((t) =>
                typeof t === "string" ? (
                  <p key={t}>
                    <Rich text={t} />
                  </p>
                ) : (
                  <Voice key={t.voice} text={t.voice} name={san} avatar={avatar} compact />
                ),
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** 開いた中身の1項目（小見出し＋本文） */
function Item({ label, title, children }: { label?: string; title: string; children: React.ReactNode }) {
  return (
    <li className="grid gap-x-5 gap-y-1 sm:grid-cols-[5.5em_minmax(0,1fr)]">
      {label && (
        <span className="font-serif text-[13px] font-bold tracking-[0.1em] text-accent sm:pt-0.5">{label}</span>
      )}
      <div className={label ? "" : "sm:col-span-2"}>
        <p className="font-serif text-[15px] font-bold leading-[1.7] tracking-[0.06em] text-ocean">{title}</p>
        <div className="mt-1 text-[13.5px] leading-[1.95] text-ink/85">{children}</div>
      </div>
    </li>
  );
}

/** 吹き出しの顔写真。顔だけの正方形ならそのまま、そうでなければ Voice 側で切り抜く */
function avatarOf(p: Advisor): Avatar | undefined {
  return p.avatar && p.avatarSquare ? { src: p.avatar, square: true } : p.avatar;
}

export default async function AdvisorPage({ params }: PageProps<"/advisors/[id]">) {
  const { id } = await params;
  const p = getAdvisor(id);
  if (!p) notFound();
  const san = `${p.callName ?? p.name.split(" ")[0]}さん`;
  const d = p.detail;
  const ph = p.photos ?? {};
  const rows = p.photoLayout === "rows";

  return (
    <>
      <Header variant="solid" />
      <main className="bg-white">
        {/* ヒーロー */}
        <section className="relative h-[440px] overflow-hidden bg-gradient-to-r from-[#3a8ae4] via-[#4f9cec] to-[#6aaef0] text-white lg:h-[clamp(500px,40vw,660px)]">
          <Photo
            src={p.heroImage}
            alt={p.heroAlt}
            // PC では写真を切り詰めず、右側に全体を見せて左端を空の色へなじませる
            className="hero-zoom !absolute inset-0 lg:left-auto lg:aspect-[16/9] fade-left-lg"
            imgClassName="object-[82%_center] lg:object-center"
            sizes="(min-width: 1024px) 62vw, 100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1b62c4]/90 via-[#2f7fd6]/50 to-[#2f7fd6]/5 lg:bg-gradient-to-r lg:from-[#2a7bd8]/80 lg:via-[#6fb0ec]/35 lg:to-transparent" />
          {/* 名前のまわりだけ、左下を白くかすませる */}
          <div className="absolute inset-y-0 left-0 hidden w-[62%] bg-[linear-gradient(to_top,rgba(255,255,255,0.94),rgba(255,255,255,0.6)_30%,transparent_58%)] [mask-image:linear-gradient(to_right,#000_52%,transparent)] lg:block" />
          <div className="relative mx-auto flex h-full max-w-[1360px] flex-col justify-end px-6 pb-12 lg:justify-center lg:px-[clamp(40px,6vw,96px)] lg:pb-0">
            {p.lettering ? (
              <Lettering
                lt={p.lettering}
                text={p.heroCatch.join("")}
                sizes="(min-width: 1024px) 40vw, 86vw"
                className="w-[min(86vw,calc(var(--ar)*180px))] lg:w-[min(42vw,calc(var(--ar)*clamp(160px,14vw,230px)))]"
              />
            ) : (
              // 筆文字の画像がまだない人は、明朝体の文字で出す
              <h1 className="font-serif text-[clamp(1.3rem,5.6vw,2.2rem)] font-bold leading-[1.5] tracking-[0.08em] drop-shadow-[0_2px_12px_rgba(12,52,120,0.45)] lg:text-[clamp(1.8rem,2.9vw,2.8rem)]">
                {p.heroCatch.map((l, i) => (
                  <span key={l} className="rise block" style={{ "--wd": `${0.3 + i * 0.5}s` } as React.CSSProperties}>
                    {l}
                  </span>
                ))}
              </h1>
            )}
            <p
              style={{ "--wd": "2.3s" } as React.CSSProperties}
              className="rise mt-4 font-serif text-[clamp(1rem,1.7vw,1.45rem)] tracking-[0.12em] drop-shadow-[0_1px_6px_rgba(12,52,120,0.5)] lg:mt-[clamp(10px,1.2vw,18px)]"
            >
              {p.heroSub}
            </p>
            {/* 名前と基本情報（PC はヒーローの中、スマホは下のカード） */}
            <div className="rise hidden lg:block" style={{ "--wd": "2.6s" } as React.CSSProperties}>
              <span className="mt-[clamp(14px,1.8vw,26px)] inline-block rounded-[3px] bg-ocean px-4 py-1 text-[13px] font-bold tracking-[0.12em] text-white">
                {p.badge}
              </span>
              <p className="mt-2 font-serif text-[clamp(2.3rem,3.9vw,3.4rem)] font-bold leading-[1.25] tracking-[0.1em] text-ink">
                {p.name}
              </p>
              <p className="font-serif text-[clamp(0.95rem,1.4vw,1.2rem)] tracking-[0.14em] text-ink/90">{p.romaji}</p>
              <Facts p={p} className="mt-[clamp(10px,1.4vw,20px)]" />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1360px] px-5 lg:px-6">
          {/* スマホ: 名前と基本情報のカード */}
          <aside
            data-reveal=""
            className="relative z-10 -mt-6 rounded-md bg-pale px-6 pb-6 pt-5 shadow-[0_2px_14px_rgba(15,63,140,0.12)] lg:hidden"
          >
            <span className="inline-block rounded-[3px] bg-ocean px-4 py-1 text-xs font-bold tracking-widest text-white">
              {p.badge}
            </span>
            <p className="mt-3 font-serif text-[34px] font-bold leading-tight tracking-[0.08em] text-ink">{p.name}</p>
            <p className="mt-1 font-serif text-[16px] tracking-[0.1em] text-ink/85">{p.romaji}</p>
            <Facts p={p} className="mt-5 border-t border-line pt-5" />
          </aside>

          {/* 目次 + 01 */}
          <div className="grid gap-x-8 gap-y-8 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:pt-6">
            <nav
              data-reveal=""
              aria-label="目次"
              className="hidden h-fit border border-line bg-white shadow-[0_2px_10px_rgba(15,63,140,0.08)] lg:block"
            >
              <p className="bg-ocean px-5 py-2 font-serif text-[18px] font-bold tracking-[0.2em] text-white">目次</p>
              <ol className="px-3 py-1">
                {toc(p).map((t) => (
                  <li key={t.no} className="border-b border-line last:border-0">
                    <a
                      href={t.href}
                      className="group flex items-center gap-3 px-1 py-[7px] font-serif text-[13px] tracking-[0.06em] text-ink transition-colors hover:text-accent"
                    >
                      <span className="text-accent">{t.no}</span>
                      <span className="flex-1">{t.label}</span>
                      <svg
                        viewBox="0 0 8 12"
                        className="h-2.5 w-1.5 text-sub transition-transform group-hover:translate-x-0.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        aria-hidden
                      >
                        <path d="M1.500 1.500 6 6l-4.500 4.500" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* 01 */}
            <section id="about" className="grid scroll-mt-6 gap-6 lg:grid-cols-[minmax(0,10fr)_minmax(0,11fr)] lg:gap-8">
              <div data-reveal="stagger">
                <Heading no="01">この人について</Heading>
                <Title lines={p.aboutTitle} large />
                {p.about.map((para) => (
                  <p key={para} className="mt-3 text-[15px] leading-[1.9] text-ink/85 first-of-type:mt-4 lg:text-[13.5px]">
                    <Rich text={para} />
                  </p>
                ))}
                <div data-reveal="stagger" className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Pill key={t}>{t}</Pill>
                  ))}
                </div>
              </div>
              <div
                className={
                  rows
                    ? "grid aspect-[4/5] grid-rows-[minmax(0,58fr)_minmax(0,41fr)] gap-1.5 lg:aspect-auto lg:min-h-[520px]"
                    : "grid aspect-[19/10] grid-cols-[minmax(0,68fr)_minmax(0,31fr)] gap-1.5 lg:aspect-auto lg:min-h-[260px]"
                }
              >
                <Photo src={p.image} alt={p.imageAlt} position={p.imagePosition ?? "60% 20%"} reveal="wipe" />
                <div className={`grid gap-1.5 ${rows ? "grid-cols-2" : "grid-rows-[55fr_43fr]"}`}>
                  <Photo src={ph.sub1?.src ?? "/images/campus-walk.webp"} alt={ph.sub1?.alt} position={ph.sub1?.position} sizes="(min-width: 1024px) 20vw, 50vw" reveal="wipe" />
                  <Photo src={ph.sub2?.src ?? "/images/globe-desk.webp"} alt={ph.sub2?.alt} position={ph.sub2?.position} sizes="(min-width: 1024px) 20vw, 50vw" reveal="wipe" />
                </div>
              </div>
            </section>
          </div>

          {/* 02 */}
          <section id="passion" className="mt-10 scroll-mt-6 lg:mt-7">
            <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,36fr)_minmax(0,32fr)_minmax(0,30fr)] lg:gap-8">
              <Photo
                reveal="wipe"
                src={p.passionPhoto?.src ?? "/images/counseling.webp"}
                alt={p.passionPhoto?.alt ?? ""}
                className="aspect-[16/9] lg:aspect-[2/1]"
                position="center 35%"
              />
              <div data-reveal="stagger">
                <Heading no="02">仕事に懸ける想い</Heading>
                <Title lines={p.quote} />
                <Body paras={p.quoteNote} />
              </div>
              {/* 手書きのひとことを添えた写真カード */}
              <figure
                data-reveal=""
                className="relative mx-3 aspect-[16/10] -rotate-[4deg] border-[5px] border-white shadow-[0_6px_22px_rgba(15,63,140,0.28)] lg:mx-0 lg:-mr-2 lg:translate-y-1"
              >
                <Photo
                  src={ph.note?.src ?? "/images/sunrise-plane.webp"}
                  alt=""
                  position={ph.note?.position}
                  className="!absolute inset-0"
                  sizes="(min-width: 1024px) 30vw, 90vw"
                />
                {/* 本人の写真のときは、手書きの文字が読めるよう上側を少し暗くする */}
                {ph.note && <div className="absolute inset-x-0 top-0 h-[62%] bg-gradient-to-b from-[#0a2a5e]/65 via-[#0a2a5e]/35 to-transparent" />}
                <figcaption className="absolute inset-x-[9%] top-[13%] whitespace-nowrap font-hand text-[clamp(1rem,4.6vw,1.5rem)] leading-[1.6] tracking-[0.06em] text-white drop-shadow-[0_1px_6px_rgba(12,52,120,0.6)] lg:text-[clamp(1rem,1.75vw,1.6rem)]">
                  <span className="block">{p.note[0]}</span>
                  <span className="block pl-[1.2em]">{p.note[1]}</span>
                </figcaption>
              </figure>
            </div>
            <OpenPanel>
              {/* 読み物なので、1行が長くなりすぎないよう幅を絞って中央に置く */}
              <div className="mx-auto max-w-[860px] space-y-9">
                {d.interview.map((sec) => (
                  <div key={sec.heading}>
                    <h3 className="border-l-[3px] border-accent pl-3 font-serif text-[16px] font-bold leading-[1.6] tracking-[0.06em] text-ocean">
                      {sec.heading}
                    </h3>
                    <div className="mt-3 space-y-3 text-[13.5px] leading-[1.95] text-ink/85">
                      {sec.body.map((t) =>
                        typeof t === "string" ? (
                          <p key={t}>
                            <Rich text={t} />
                          </p>
                        ) : (
                          <Voice key={t.voice} text={t.voice} name={san} avatar={avatarOf(p)} />
                        ),
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </OpenPanel>
          </section>

          {/* 03 / 04 */}
          <div className="mt-10 grid gap-x-8 gap-y-10 lg:mt-12 lg:grid-cols-[minmax(0,53fr)_minmax(0,46fr)]">
            <Disclosure id="story" className="scroll-mt-6">
              <div className="grid gap-5 sm:grid-cols-[minmax(0,11fr)_minmax(0,9fr)]">
                <div data-reveal="stagger">
                  <Heading no="03">これまでの歩み</Heading>
                  <Title lines={p.story.title} />
                  <Body paras={p.story.body} />
                  <DisclosureButton className="mt-4 w-full rounded-sm sm:w-auto">詳しく見る</DisclosureButton>
                </div>
                <Photo
                  reveal="wipe"
                  src={ph.story?.src ?? "/images/passport-desk.webp"}
                  alt={ph.story?.alt ?? ""}
                  position={ph.story?.position}
                  className="order-first aspect-[16/9] sm:order-none sm:aspect-[3/2] sm:self-start"
                  sizes="(min-width: 640px) 30vw, 100vw"
                />
              </div>
              <DisclosurePanel>
                <ol className="space-y-5">
                  {d.timeline.map((t) => (
                    <Item key={t.title} label={t.year} title={t.title}>
                      {t.text}
                      {t.link && (
                        <>
                          {" "}
                          <a
                            href={t.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 whitespace-nowrap text-accent underline underline-offset-4 hover:opacity-70"
                          >
                            {t.link.label}
                            <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
                              <path d="M5 2H2v8h8V7M7 2h3v3M10 2 5.5 6.5" />
                            </svg>
                          </a>
                        </>
                      )}
                    </Item>
                  ))}
                </ol>
              </DisclosurePanel>
            </Disclosure>
            <Disclosure id="strength" className="scroll-mt-6">
              <div className="grid gap-5 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                <div data-reveal="stagger">
                  <Heading no="04">得意なこと・こだわり</Heading>
                  <Title lines={p.strength.title} />
                  <Body paras={p.strength.body} />
                  <DisclosureButton className="mt-4 w-full rounded-sm sm:w-auto">得意な相談を見る</DisclosureButton>
                </div>
                <Photo
                  reveal="wipe"
                  src={ph.strength?.src ?? "/images/campus.webp"}
                  alt={ph.strength?.alt ?? ""}
                  position={ph.strength?.position}
                  className="order-first aspect-[16/9] sm:order-none sm:aspect-square sm:self-start"
                  sizes="(min-width: 640px) 20vw, 100vw"
                />
              </div>
              <DisclosurePanel>
                <ul className="space-y-5">
                  {d.strengths.map((pj) => (
                    <li key={pj.name}>
                      <p className="font-serif text-[15px] font-bold leading-[1.7] tracking-[0.06em] text-ocean">{pj.name}</p>
                      {pj.meta && <p className="mt-0.5 text-[11px] font-bold tracking-wider text-accent">{pj.meta}</p>}
                      <div className="mt-1 space-y-2.5 text-[13.5px] leading-[1.95] text-ink/85">
                        {(typeof pj.text === "string" ? [pj.text] : pj.text).map((t) =>
                          typeof t === "string" ? (
                            <p key={t}>{t}</p>
                          ) : (
                            <div
                              key={t.photos[0].src}
                              className={`py-1.5 ${t.photos.length === 1 ? "mx-auto max-w-[300px]" : "grid grid-cols-2 gap-2 sm:grid-cols-4"}`}
                            >
                              {t.photos.map((photo) => (
                                <Photo
                                  key={photo.src}
                                  src={photo.src}
                                  alt={photo.alt}
                                  position={photo.position}
                                  className="aspect-[3/4]"
                                  sizes={t.photos.length === 1 ? "300px" : "(min-width: 1024px) 12vw, (min-width: 640px) 22vw, 46vw"}
                                />
                              ))}
                            </div>
                          ),
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </DisclosurePanel>
            </Disclosure>
          </div>

          {/* 05 / 06（05 の続きのカードは2列の下に全幅で敷く。スマホでは 06 より先に出す） */}
          <div className="mt-10 grid gap-x-8 gap-y-10 lg:mt-12 lg:grid-cols-[minmax(0,53fr)_minmax(0,46fr)] lg:gap-y-0">
            <section id="support" className="scroll-mt-6 lg:order-1">
              <div className="grid gap-5 sm:grid-cols-[minmax(0,11fr)_minmax(0,9fr)]">
                <div data-reveal="stagger">
                  <Heading no="05">サポートへの想い</Heading>
                  <Title lines={p.support.title} />
                  <Body paras={p.support.body} />
                </div>
                <Photo
                  reveal="wipe"
                  src={ph.support?.src ?? "/images/documents.webp"}
                  alt={ph.support?.alt ?? ""}
                  position={ph.support?.position}
                  className="order-first aspect-[16/9] sm:order-none sm:aspect-[3/2] sm:self-start"
                  sizes="(min-width: 640px) 30vw, 100vw"
                />
              </div>
            </section>
            <div className="-mt-4 lg:order-3 lg:col-span-2 lg:mt-0">
              <OpenPanel>
                <ThoughtCards items={d.promises} label={(i) => `想い ${i + 1}`} san={san} avatar={avatarOf(p)} />
              </OpenPanel>
            </div>
            <section id="skills" data-reveal="stagger" className="scroll-mt-6 lg:order-2">
              <Heading no="06">{skillsLabel(p)}</Heading>
              {p.licenses.length > 0 ? (
                <>
                  <CheckList items={p.licenses} />
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <p className="mr-2 font-serif text-[13px] font-bold tracking-wider">得意な相談</p>
                    {p.fields.map((f) => (
                      <Pill key={f}>{f}</Pill>
                    ))}
                  </div>
                </>
              ) : (
                <CheckList items={p.fields} />
              )}
            </section>
          </div>

          {/* 07 */}
          <section id="future" className="mt-12 scroll-mt-6 pb-12 lg:mt-14 lg:pb-14">
            <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,42fr)_minmax(0,57fr)] lg:gap-8">
              <Photo
                reveal="wipe"
                src={ph.future?.src ?? "/images/takeoff.webp"}
                alt={ph.future?.alt ?? ""}
                className="aspect-[16/9] lg:aspect-[7/2]"
                position={ph.future?.position ?? "center 45%"}
              />
              <div data-reveal="stagger">
                <Heading no="07">これから目指すもの</Heading>
                <Title lines={p.future.title} />
                <Body paras={p.future.body} />
              </div>
            </div>
            <OpenPanel>
              <ThoughtCards items={d.vision} san={san} avatar={avatarOf(p)} />
            </OpenPanel>
          </section>

        </div>

        <ContactBanner
          layout="split"
          tone="white"
          note={p.contact.note}
          actionsTitle={`${san}の活動について`}
          actions={[{ href: p.contact.href, label: p.contact.label }, ...p.links]}
        />
      </main>
      <Footer />
      {/* モバイル: 追従する問い合わせ導線 */}
      <div className="h-[76px] bg-ocean-deep lg:hidden" />
      <div className="rise fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 py-3 shadow-[0_-4px_16px_rgba(15,63,140,0.1)] backdrop-blur lg:hidden">
        <Button href={p.contact.href} className="w-full rounded-sm">
          {san}に相談する
        </Button>
      </div>
    </>
  );
}
