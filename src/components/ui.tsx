import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const SITE_NAME = "HORIZON";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 10"
      className={`h-2.5 w-5 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden
    >
      <path d="M0 5h18M14 1l4 4-4 4" />
    </svg>
  );
}

/** 水平線と、その向こうから昇る光の印。メディア名 HORIZON の由来をそのまま形にしている */
export function HorizonMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 22"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M2 15h36M11 15a9 9 0 0 1 18 0M10 20h20" />
    </svg>
  );
}

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const color = tone === "light" ? "text-white" : "text-ocean";
  return (
    <Link href="/" aria-label={`${SITE_NAME} 留学アドバイザーに出会うメディア`} className={`flex items-center gap-3 ${color}`}>
      <HorizonMark className="h-[22px] w-10" />
      <span className="flex flex-col">
        <span className="text-[21px] leading-none font-bold tracking-[0.3em]">HORIZON</span>
        <span className="mt-1.5 text-[9px] leading-none font-medium tracking-[0.16em] opacity-85">
          留学アドバイザーに出会うメディア
        </span>
      </span>
    </Link>
  );
}

export type ButtonVariant = "ocean" | "white" | "outline-light" | "outline-dark";
export type ButtonSize = "xs" | "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  ocean: "bg-ocean text-white hover:bg-ocean-soft",
  white: "bg-white text-ocean hover:bg-pill",
  "outline-light": "border border-white/80 text-white hover:bg-white hover:text-ocean",
  "outline-dark": "border border-ocean text-ocean bg-white/60 hover:bg-ocean hover:text-white",
};

const sizes: Record<ButtonSize, string> = {
  xs: "h-11 px-5 text-xs gap-3 lg:h-7 lg:px-4 lg:text-[11px]",
  sm: "h-11 px-5 text-xs gap-3 lg:h-9",
  md: "h-12 px-6 text-sm gap-4 sm:px-8 sm:gap-5",
  lg: "h-14 px-6 text-[15px] gap-4 sm:px-10 sm:gap-6",
};

/** ボタンの見た目（リンクでも開閉ボタンでも同じ見た目にするため共通化） */
export function buttonClass({
  variant = "ocean",
  size = "md",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return `group inline-flex items-center justify-center whitespace-nowrap font-bold tracking-wider transition-colors duration-300 ${sizes[size]} ${variants[variant]} ${className}`;
}

export function Button({
  href,
  children,
  variant = "ocean",
  size = "md",
  className = "",
  reveal = false,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  reveal?: boolean;
}) {
  const inner = (
    <>
      <span>{children}</span>
      <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );
  // 外部サイト（各アドバイザーの相談フォームなど）は新しいタブで開く
  if (/^https?:\/\//.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-reveal={reveal ? "" : undefined}
        className={buttonClass({ variant, size, className })}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} data-reveal={reveal ? "" : undefined} className={buttonClass({ variant, size, className })}>
      {inner}
    </Link>
  );
}

export function Photo({
  src,
  alt = "",
  className = "",
  position,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  imgClassName = "",
  reveal,
}: {
  src: string;
  alt?: string;
  className?: string;
  position?: string;
  sizes?: string;
  priority?: boolean;
  imgClassName?: string;
  /** スクロール演出: "wipe"=横から開く / "up"=下からふわっと */
  reveal?: "wipe" | "up";
}) {
  return (
    <div data-reveal={reveal === "up" ? "" : reveal} className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={!priority && reveal === "wipe" ? "eager" : undefined}
        quality={90}
        className={`object-cover ${imgClassName}`}
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  );
}
