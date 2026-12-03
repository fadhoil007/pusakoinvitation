import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AGENCY, waLink } from "../config";
import { cn } from "../utils/cn";

const links = [
  { href: "#unggulan", label: "Desain Minang" },
  { href: "#portofolio", label: "Portofolio" },
  { href: "#keunggulan", label: "Keunggulan" },
  { href: "#paket", label: "Paket" },
  { href: "#faq", label: "FAQ" },
];

export function Logo({ light }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5">
      <span className={cn("flex h-9 w-9 items-center justify-center rounded-full", light ? "bg-emas-light/15 ring-1 ring-emas-light/40" : "bg-rendang")}>
        <svg viewBox="0 0 40 40" width="22" height="22" aria-hidden="true">
          <path d="M3 22 Q20 32 37 22 L36 26 Q20 36 4 26 Z" fill="#ECD08A" />
          <path d="M6 22 C7 15 9 12 8 8 C11 12 12 16 13 22Z M15 24 C16 17 18 14 18 10 C20 14 21 18 22 24Z M24 22 C25 17 27 13 30 9 C30 13 31 16 32 22Z" fill="#ECD08A" />
          <rect x="9" y="26" width="22" height="7" fill="#ECD08A" opacity=".8" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={cn("block font-display text-xl font-bold tracking-wide", light ? "text-gading" : "text-rendang")}>Pusako</span>
        <span className={cn("block font-cinzel text-[9px] uppercase tracking-[0.4em]", light ? "text-emas-light" : "text-emas")}>Invitation</span>
      </span>
    </a>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all", scrolled || open ? "bg-gading/90 shadow-sm backdrop-blur-md" : "bg-transparent")}>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-lantak/75 transition hover:text-marawa">{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={waLink("Halo Pusako Invitation, saya ingin pesan undangan pernikahan digital.")}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-rendang px-5 py-2.5 text-sm font-semibold text-emas-light transition hover:bg-marawa sm:inline-block"
          >
            Pesan Sekarang
          </a>
          <button className="flex h-10 w-10 items-center justify-center rounded-full text-rendang lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-emas/20 px-5 pb-5 lg:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-emas/15 py-3.5 text-[15px] font-medium text-lantak/80">{l.label}</a>
          ))}
          <a href={waLink("Halo Pusako Invitation, saya ingin pesan undangan pernikahan digital.")} target="_blank" rel="noreferrer" className="mt-4 block rounded-full bg-rendang py-3 text-center text-sm font-semibold text-emas-light">
            Pesan via WhatsApp
          </a>
        </div>
      )}
      <span className="sr-only">{AGENCY.name}</span>
    </header>
  );
}
