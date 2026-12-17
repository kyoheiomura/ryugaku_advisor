import type { Metadata } from "next";
import Link from "next/link";
import ContactBanner from "@/components/ContactBanner";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Lettering from "@/components/Lettering";
import SearchPanel from "@/components/SearchPanel";
import { Photo } from "@/components/ui";
import { searchLettering } from "@/lib/advisors";

export const metadata: Metadata = {
  title: "アドバイザーを探す",
  description: "この人に、相談したい。留学の種類・得意な国・経験・地域から留学アドバイザーを検索できます。",
};

export default function AdvisorsPage() {
  return (
    <>
      <Header variant="solid" active="search" />
      <main className="bg-gradient-to-b from-[#f4f9fe] to-white">
        {/* ヒーロー */}
        <section className="relative h-[300px] overflow-hidden bg-gradient-to-r from-[#3a8ae4] via-[#4f9cec] to-[#6aaef0] text-white md:h-[clamp(320px,30vw,460px)]">
          <Photo
            src="/images/search-hero.webp"
            alt=""
            className="hero-zoom !absolute inset-0 md:left-auto md:aspect-[16/9] fade-left"
            imgClassName="object-[82%_center] md:object-center"
            sizes="(min-width: 768px) 56vw, 100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1b62c4]/90 via-[#2f7fd6]/50 to-[#2f7fd6]/5 md:bg-gradient-to-r md:from-[#2a7bd8]/80 md:via-[#6fb0ec]/35 md:to-transparent" />
          <div className="relative mx-auto flex h-full max-w-[1360px] flex-col justify-end px-6 pb-8 md:justify-center md:px-20 md:pb-0">
            <Lettering
              lt={searchLettering}
              text="アドバイザーを探す。この人に、相談したい。"
              sizes="(min-width: 768px) 40vw, 80vw"
              className="w-[min(80vw,calc(var(--ar)*150px))] md:w-[min(42vw,calc(var(--ar)*clamp(150px,15.5vw,230px)))]"
            />
            <p
              className="rise mt-4 font-serif text-[clamp(1rem,1.9vw,1.6rem)] leading-[1.8] tracking-[0.12em] drop-shadow-[0_1px_6px_rgba(12,52,120,0.45)] md:mt-6"
              style={{ "--wd": "2.3s" } as React.CSSProperties}
            >
              そんな出会いが、きっと見つかる。
            </p>
          </div>
        </section>

        {/* パンくず */}
        <nav aria-label="パンくずリスト" className="mx-auto max-w-[1680px] px-5 pt-4 md:px-10 md:pt-5 xl:px-12">
          <ol className="flex items-center gap-3 text-[13px] tracking-wider text-ink">
            <li>
              <Link href="/" className="flex items-center gap-2 text-accent transition-opacity hover:opacity-70">
                <svg viewBox="0 0 16 16" className="h-4 w-4 text-sub" fill="currentColor" aria-hidden>
                  <path d="M8 1.500 1 7.500h2V14h3.800v-4h2.400v4H13V7.500h2L8 1.500Z" />
                </svg>
                トップ
              </Link>
            </li>
            <li aria-hidden className="text-sub">
              &gt;
            </li>
            <li aria-current="page">アドバイザーを探す</li>
          </ol>
        </nav>

        <SearchPanel />

        <ContactBanner layout="split" />
      </main>
      <Footer />
    </>
  );
}
