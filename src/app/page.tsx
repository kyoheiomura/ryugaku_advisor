import type React from "react";
import Link from "next/link";
import ContactBanner from "@/components/ContactBanner";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HorizonArt from "@/components/HorizonArt";
import { Arrow, Button, Photo } from "@/components/ui";
import Lettering from "@/components/Lettering";
import { advisors, topLettering } from "@/lib/advisors";

export default function Home() {
  return (
    <>
      <Header variant="overlay-dark" />
      <main>
        {/* ヒーロー */}
        <section className="relative h-[min(92svh,700px)] overflow-hidden bg-gradient-to-br from-[#1c5fc0] via-[#5aa2e6] to-[#cfe6fa] text-white md:h-[clamp(580px,54vw,820px)]">
          <Photo
            src="/images/hero-top.webp"
            alt="海外のキャンパスを背に、空を見上げる留学アドバイザー"
            className="hero-zoom !absolute inset-0"
            imgClassName="object-[80%_center] md:object-[center_20%]"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f3f8c]/90 via-[#1b62c4]/45 to-[#1b62c4]/5 md:bg-gradient-to-r md:from-[#1552b4]/85 md:via-[#2f7fd6]/35 md:to-transparent" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0f3f8c]/55 to-transparent" />
          <div className="relative mx-auto flex h-full max-w-[1360px] flex-col justify-end px-6 pb-[212px] md:justify-center md:px-14 md:pb-[clamp(96px,10vw,150px)] md:pt-16">
            <Lettering
              lt={topLettering}
              text="水平線の向こうを、知っている人がいる。"
              delays={["0.3s", "1.35s"]}
              sizes="(min-width: 768px) 50vw, 86vw"
              className="w-[min(86vw,calc(var(--ar)*190px))] md:w-[min(48vw,calc(var(--ar)*clamp(200px,20vw,300px)))]"
            />
            <p
              className="rise mt-[clamp(1.25rem,2.6vw,2.25rem)] font-serif text-[clamp(1rem,1.9vw,1.6rem)] leading-[1.9] tracking-[0.12em] drop-shadow-[0_1px_8px_rgba(8,36,96,0.5)]"
              style={{ "--wd": "2.6s" } as React.CSSProperties}
            >
              向こう側を知る人に、会いにいく。
              <br />
              留学アドバイザーという仕事に、誇りを。
            </p>
          </div>

          {/* 探す導線（ヒーローの下端に重ねる） */}
          <div
            className="rise absolute inset-x-4 bottom-5 md:inset-x-10 md:bottom-[clamp(20px,2.6vw,40px)]"
            style={{ "--wd": "3s" } as React.CSSProperties}
          >
            <div className="mx-auto flex max-w-[1240px] flex-col gap-4 rounded-xl bg-white px-5 py-5 text-ink shadow-[0_10px_36px_rgba(8,36,96,0.28)] md:flex-row md:items-center md:gap-6 md:py-4 md:pl-8 md:pr-4">
              <div className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:items-center md:gap-6">
                <p className="flex items-center gap-3 font-bold tracking-[0.08em] text-[19px] md:text-[clamp(1.15rem,1.9vw,1.6rem)]">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-ocean md:h-7 md:w-7" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                    <circle cx="10.5" cy="10.500" r="7" />
                    <path d="M16 16l6 6" strokeLinecap="round" />
                  </svg>
                  留学アドバイザーを探す
                </p>
                <span className="hidden h-7 w-px shrink-0 bg-line md:block" />
                <p className="text-[12px] tracking-wider text-sub md:text-[13px]">留学の種類・国・地域などから検索できます</p>
              </div>
              <Button href="/advisors" className="w-full shrink-0 rounded-md md:w-auto md:min-w-[250px]">
                アドバイザーを探す
              </Button>
            </div>
          </div>
        </section>

        {/* 誰かの挑戦に、人生をかける。 */}
        <section className="relative overflow-hidden bg-[#0f3f8c] text-white">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c3580] via-[#11479c] to-[#1a5ab8]" />
          <div className="relative mx-auto grid max-w-[1560px] lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
            <div className="px-6 py-14 md:px-14 lg:py-16">
              <h2 data-reveal="" className="font-serif text-[clamp(1.8rem,3.6vw,3.1rem)] font-bold leading-[1.45] tracking-[0.08em]">
                誰かの挑戦に、
                <br />
                人生をかける。
              </h2>
              <p data-reveal="" className="mt-7 font-serif text-[15px] leading-[2] tracking-[0.1em] text-white/90">
                語学留学を支える人も、スポーツ留学に伴走する人も。
                <br />
                それぞれの場所で、挑戦を後押しする
                <br />
                留学アドバイザーたちがいる。
              </p>
              <Button href="/#feature" variant="outline-light" className="mt-9 w-full rounded-[4px] sm:w-auto sm:min-w-[270px]" reveal>
                特集・インタビューを見る
              </Button>
            </div>
            <div className="relative flex h-[280px] pb-5 sm:h-[360px] lg:h-auto lg:min-h-[430px] lg:py-6">
              <Photo
                src="/images/counseling.webp"
                alt=""
                className="slant -mr-[7.4%] h-full flex-1"
                reveal="up"
                position="58% 20%"
                sizes="30vw"
              />
              <Photo
                src="/images/sunrise-plane.webp"
                alt=""
                className="slant -mr-[7.4%] h-full flex-1"
                reveal="up"
                position="58% 20%"
                sizes="30vw"
              />
              <Photo
                src="/images/campus-walk.webp"
                alt=""
                className="slant-last h-full flex-1"
                reveal="up"
                position="60% center"
                sizes="30vw"
              />
            </div>
          </div>
        </section>

        {/* 特集 */}
        <section id="feature" className="scroll-mt-6 bg-white">
          <div className="mx-auto grid max-w-[1360px] gap-10 px-6 py-12 md:px-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,10fr)] lg:items-center lg:py-12">
            <div data-reveal="stagger">
              <p className="flex items-center gap-5 font-serif text-[13px] font-medium tracking-[0.3em] text-accent">
                FEATURE
                <span data-reveal="line" className="h-px flex-1 bg-accent/60" />
              </p>
              <h2 className="mt-6 font-serif text-[clamp(1.7rem,3.1vw,2.7rem)] font-bold leading-[1.5] tracking-[0.06em]">
                留学アドバイザーの、
                <br />
                生きざまに迫る。
              </h2>
              <p className="mt-6 text-[15px] leading-[2] text-ink/85">
                仕事に懸ける想い、乗り越えてきた道、そしてこれからの夢。
                <br />
                プロフェッショナルたちのストーリーをお届けします。
              </p>
              <Button href="/advisors" variant="outline-dark" className="mt-8 w-full rounded-[4px] sm:w-auto sm:min-w-[300px]">
                特集・インタビューをもっと見る
              </Button>
            </div>
            {/* 取材した人のインタビュー（1人目） */}
            <div className="grid gap-5">
              {advisors.map((p) => (
                <Link
                  key={p.id}
                  href={`/advisors/${p.id}`}
                  data-slide=""
                  className="group relative grid overflow-hidden bg-ocean-deep text-white sm:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]"
                >
                  <Photo
                    src={p.heroImage}
                    alt={p.imageAlt}
                    className="aspect-[16/10] sm:aspect-auto sm:min-h-[300px]"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 35vw, 100vw"
                  />
                  <div className="flex flex-col justify-center px-6 py-7 sm:px-8">
                    <p className="font-serif text-[11px] tracking-[0.3em] text-white/70">INTERVIEW 01</p>
                    <p className="mt-3 font-serif text-[clamp(1.2rem,1.9vw,1.6rem)] font-bold leading-[1.6] tracking-[0.06em]">
                      {p.cardCatch.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </p>
                    <p className="mt-3 text-[13px] leading-[1.85] text-white/85">{p.heroSub}</p>
                    <p className="mt-5 flex items-center justify-between gap-3 border-t border-white/25 pt-4 text-[12px] tracking-wider">
                      <span>
                        <span className="font-serif text-[16px] font-bold tracking-[0.08em]">{p.name}</span>
                        <span className="ml-2 text-white/75">{p.badge}</span>
                      </span>
                      <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* HORIZONとは（メディア名の由来） */}
        <section id="horizon" className="scroll-mt-6 bg-gradient-to-b from-pale to-white">
          <div className="mx-auto max-w-[1360px] px-6 py-16 md:px-14 lg:py-20">
            <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,11fr)_minmax(0,13fr)] lg:items-center">
              <div data-reveal="stagger">
                <p className="font-serif text-[11px] tracking-[0.35em] text-sub">ABOUT HORIZON</p>
                <h2 className="mt-5 font-serif text-[clamp(1.6rem,2.5vw,2.1rem)] font-bold leading-[1.6] tracking-[0.08em]">
                  向こう側を知る人に、
                  <br />
                  会いにいく。
                </h2>
                <p className="mt-7 text-[15px] leading-[2.1] text-ink/85">
                  ホライズン（horizon）は、水平線のこと。岸から見える、いちばん遠い線です。
                  その向こうに何があるのか、ここからは見えません。
                  留学を考える人にとっての海外も、まだ見えない「向こう側」です。
                </p>
                <p className="mt-4 text-[15px] leading-[2.1] text-ink/85">
                  だから、向こう側を知っている人の話を聞きたい。
                  HORIZON は、留学アドバイザー一人ひとりの声を伝え、
                  留学を考える人との出会いをつくるメディアです。
                </p>
              </div>

              <HorizonArt />
            </div>

            {/* 名前に込めた、もうひとつの意味 */}
            <div data-reveal="stagger" className="mx-auto mt-16 max-w-[820px] text-center lg:mt-24">
              <p className="flex items-center justify-center gap-5 font-serif text-[15px] italic tracking-[0.12em] text-accent md:text-[17px]">
                <span data-reveal="line" className="h-px w-10 bg-accent/60 md:w-16" />
                broaden one’s horizons
                <span data-reveal="line" className="h-px w-10 origin-right bg-accent/60 md:w-16" />
              </p>
              <h3 className="mt-6 font-serif text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-[1.6] tracking-[0.1em] text-ocean">
                視野は、
                <br className="sm:hidden" />
                人との出会いで広がる。
              </h3>
              <p className="mt-7 text-left text-[15px] leading-[2.2] text-ink/85 md:text-center">
                英語では「視野を広げる」ことを、水平線を広げる、と言います。
                <br className="hidden md:block" />
                水平線の向こうは、進んだ人にしか見えません。そして進んだ先には、また次の水平線が現れます。
              </p>
              <p className="mt-4 text-left text-[15px] leading-[2.2] text-ink/85 md:text-center">
                留学アドバイザーは、行き先を決めてくれる人ではありません。
                <br className="hidden md:block" />
                どの方角を目指すのかを、いちばん近くで一緒に考えてくれる人です。
                <br className="hidden md:block" />
                だから私たちは、資格や実績よりも先に、その人自身を伝えたいと考えています。
              </p>
            </div>
          </div>
        </section>

        <ContactBanner />
      </main>
      <Footer />
    </>
  );
}
