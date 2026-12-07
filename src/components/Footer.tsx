import Link from "next/link";
import { NAV } from "./Header";
import { Logo } from "./ui";

export default function Footer() {
  return (
    <footer className="mt-auto bg-ocean-deep text-white">
      <div
        data-reveal="stagger"
        className="mx-auto flex max-w-[1360px] flex-col gap-7 px-5 py-10 md:px-10 lg:flex-row lg:items-center lg:gap-10 lg:py-7"
      >
        <Logo />
        <span className="hidden h-8 w-px bg-white/30 lg:block" />
        <nav className="flex flex-wrap gap-x-9 gap-y-1 lg:gap-y-3">
          {NAV.map((n) => (
            <Link
              key={n.key}
              href={n.href}
              className="py-2 text-xs tracking-wider text-white/85 transition-opacity hover:opacity-60 lg:py-0"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <span className="hidden h-8 w-px bg-white/30 lg:ml-auto lg:block" />
        <p className="text-[11px] tracking-wider text-white/80">© HORIZON. All rights reserved.</p>
      </div>
    </footer>
  );
}
