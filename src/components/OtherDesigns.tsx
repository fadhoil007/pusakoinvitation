import { ArrowUpRight } from "lucide-react";
import { portfolio } from "../data/portfolio";
import type { PortfolioItem, TemplateId } from "../types";
import { cn } from "../utils/cn";

function Card({ item, onOpen }: { item: PortfolioItem; onOpen: (id: TemplateId) => void }) {
  const base = "group relative block w-full overflow-hidden text-left transition duration-500 hover:-translate-y-2";

  const inner: Record<string, { wrap: string; img: string; overlay: string; caption: React.ReactNode }> = {
    sage: {
      wrap: "rounded-t-[999px] rounded-b-3xl bg-[#DDE5D3] p-2 shadow-lg ring-1 ring-[#8A9A78]/30",
      img: "rounded-t-[999px] rounded-b-2xl",
      overlay: "bg-gradient-to-t from-[#3F4A35]/90 via-[#3F4A35]/10 to-transparent rounded-t-[999px] rounded-b-2xl",
      caption: (
        <div className="text-center text-white">
          <p className="text-[10px] uppercase tracking-[0.35em] opacity-80">The Wedding of</p>
          <p className="font-display text-4xl italic leading-none">Dimas & Laras</p>
        </div>
      ),
    },
    noir: {
      wrap: "bg-black p-2 shadow-lg",
      img: "grayscale",
      overlay: "bg-gradient-to-t from-black via-black/10 to-transparent",
      caption: (
        <div className="text-white">
          <p className="font-grotesk text-5xl font-bold uppercase leading-[0.85] tracking-tighter">Arga<br /><span className="font-instrument text-4xl font-normal normal-case italic">and</span> Bianca</p>
          <p className="mt-2 font-grotesk text-[10px] uppercase tracking-[0.3em] text-white/60">07.02.27</p>
        </div>
      ),
    },
    celestial: {
      wrap: "rounded-3xl bg-[#0E1330] p-2 shadow-xl shadow-indigo-900/40 ring-1 ring-white/10",
      img: "rounded-2xl opacity-80",
      overlay: "rounded-2xl bg-gradient-to-t from-[#0E1330] via-[#2B3270]/20 to-[#0E1330]/60",
      caption: (
        <div className="text-center text-white">
          <p className="text-[10px] uppercase tracking-[0.45em] text-[#B9B6F2]">Our Wedding</p>
          <p className="font-vibes text-5xl leading-none">Reyhan & Zahra</p>
        </div>
      ),
    },
    pop: {
      wrap: "rounded-3xl border-[3px] border-[#2C2A4A] bg-[#FFD9C7] p-2.5 shadow-[7px_7px_0_#2C2A4A]",
      img: "rounded-2xl border-[3px] border-[#2C2A4A]",
      overlay: "",
      caption: (
        <div className="mt-2 text-center text-[#2C2A4A]">
          <p className="font-dmserif text-3xl leading-none">Kenzo <span className="text-[#FF8A6B]">&</span> Mika</p>
          <p className="font-caveat text-xl font-bold">save the date! ♥</p>
        </div>
      ),
    },
  };
  const s = inner[item.id];
  const overlayCaption = item.id !== "pop";

  return (
    <button onClick={() => onOpen(item.id)} className={cn(base, s.wrap)} aria-label={`Lihat demo ${item.name}`}>
      <div className="relative aspect-[3/4] overflow-hidden rounded-[inherit]">
        <img src={item.cover} alt={item.name} loading="lazy" className={cn("h-full w-full object-cover transition duration-700 group-hover:scale-105", s.img)} />
        {overlayCaption && (
          <>
            <div className={cn("absolute inset-0", s.overlay)} />
            <div className="absolute inset-x-0 bottom-0 p-5">{s.caption}</div>
          </>
        )}
      </div>
      {!overlayCaption && s.caption}
      <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-lantak opacity-0 shadow-lg transition group-hover:opacity-100">
        <ArrowUpRight size={18} />
      </span>
    </button>
  );
}

export function OtherDesigns({ onOpen }: { onOpen: (id: TemplateId) => void }) {
  const others = portfolio.filter((p) => !p.featured);
  return (
    <section id="portofolio" className="relative bg-gading py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.35em] text-marawa">Portofolio Lainnya</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-rendang sm:text-5xl">Empat gaya, empat kepribadian</h2>
          <p className="mt-4 text-lg text-lantak/65">Tidak semua pasangan ingin adat. Pilih estetika yang paling “kalian banget”. Semua bisa dicoba langsung.</p>
        </div>

        <div className="mt-14 grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((item) => (
            <div key={item.id} className="flex flex-col">
              <Card item={item} onOpen={onOpen} />
              <div className="mt-5 px-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-semibold text-rendang">{item.name}</h3>
                  <div className="flex -space-x-1.5">
                    {item.palette.map((c) => (
                      <span key={c} className="h-5 w-5 rounded-full ring-2 ring-gading" style={{ background: c }} />
                    ))}
                  </div>
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-marawa">{item.category}</p>
                <p className="mt-2 text-sm leading-relaxed text-lantak/65">{item.description}</p>
                <button onClick={() => onOpen(item.id)} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-rendang underline-offset-4 hover:underline">
                  Coba demo <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
