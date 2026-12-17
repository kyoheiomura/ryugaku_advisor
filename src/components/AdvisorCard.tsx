import Link from "next/link";
import { CATEGORY_BADGE, type Advisor } from "@/lib/advisors";
import { Photo } from "./ui";

export default function AdvisorCard({ p }: { p: Advisor }) {
  return (
    <Link
      href={`/advisors/${p.id}`}
      data-slide=""
      className="group flex flex-col overflow-hidden rounded-lg bg-white shadow-[0_2px_14px_rgba(15,63,140,0.13)] transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(15,63,140,0.22)]"
    >
      <div className="relative">
        <Photo
          src={p.cover?.src ?? p.image}
          alt={p.cover?.alt ?? p.imageAlt}
          className={`${p.cover ? "aspect-video" : "aspect-[7/5]"} w-full bg-gradient-to-br from-[#e3f0fb] to-[#a9cdf0]`}
          imgClassName="transition-transform duration-700 group-hover:scale-105"
          position={p.cover ? "center" : (p.imagePosition ?? "center 15%")}
          sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
        {/* 留学の種類（丸いバッジ）。カバーには種類が入っているので出さない */}
        {!p.cover && (
        <span className="absolute left-2.5 top-2.5 flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full bg-gradient-to-b from-[#1a56b0] to-ocean text-[13px] font-bold leading-[1.3] tracking-[0.04em] text-white shadow-[0_2px_8px_rgba(10,42,94,0.35)] ring-2 ring-white/90">
          {CATEGORY_BADGE[p.category].map((l) => (
            <span key={l}>{l}</span>
          ))}
        </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-4 pb-3.5 pt-3.5">
        <p className="font-serif text-[20px] font-bold leading-[1.5] tracking-[0.05em] text-ink">
          {p.cardCatch.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </p>
        <p className="mt-2.5 flex-1 text-[12px] leading-[1.75] tracking-normal text-sub">{p.cardNote}</p>
        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-line pt-3">
          <p className="min-w-0 text-[12px] tracking-normal text-ink">
            <span className="font-serif text-[14px] font-bold tracking-[0.06em]">{p.name}</span>
            <span className="mx-1.5 text-sub/50">｜</span>経験{p.years}年<span className="mx-1.5 text-sub/50">｜</span>
            {p.region}
          </p>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ocean text-ocean transition-colors group-hover:bg-ocean group-hover:text-white">
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M2 8h12M9.5 3.5 14 8l-4.5 4.5" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
