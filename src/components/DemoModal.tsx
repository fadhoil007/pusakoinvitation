import { useEffect } from "react";
import { ArrowLeft, ArrowRight, MessageCircle, X } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { templateMap } from "../templates";
import { waLink } from "../config";
import type { TemplateId } from "../types";

export function DemoModal({ id, onClose, onChange }: { id: TemplateId; onClose: () => void; onChange: (id: TemplateId) => void }) {
  const idx = portfolio.findIndex((p) => p.id === id);
  const item = portfolio[idx];
  const Template = templateMap[id];
  const prev = portfolio[(idx - 1 + portfolio.length) % portfolio.length];
  const next = portfolio[(idx + 1) % portfolio.length];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#12090a]/90 backdrop-blur-md sm:p-6" role="dialog" aria-modal="true" aria-label={`Demo ${item.name}`}>
      <div className="absolute inset-0 hidden sm:block" onClick={onClose} />

      <div className="relative flex h-full w-full max-w-5xl items-center justify-center gap-12 lg:justify-between">
        {/* Info */}
        <div className="hidden max-w-sm flex-1 text-white lg:block">
          <p className="font-cinzel text-xs uppercase tracking-[0.3em] text-emas-light">{item.category}</p>
          <h3 className="mt-3 font-display text-5xl font-semibold leading-tight">{item.name}</h3>
          <p className="mt-1 text-white/60">{item.subtitle}</p>
          <p className="mt-5 text-[15px] leading-relaxed text-white/75">{item.description}</p>
          <div className="mt-5 flex gap-2">
            {item.palette.map((c) => (
              <span key={c} className="h-8 w-8 rounded-full ring-2 ring-white/30" style={{ background: c }} title={c} />
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <span key={t} className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/80">{t}</span>
            ))}
          </div>
          <a
            href={waLink(`Halo Pusako Invitation, saya tertarik dengan desain "${item.name}" (${item.category}). Boleh minta info paket & harga?`)}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-emas-light to-emas px-6 py-3 text-sm font-bold text-rendang transition hover:brightness-110"
          >
            <MessageCircle size={18} /> Pesan Desain Ini
          </a>
        </div>

        {/* Phone */}
        <div className="relative h-full w-full sm:h-[min(780px,92dvh)] sm:w-[380px] sm:shrink-0 sm:overflow-hidden sm:rounded-[2.6rem] sm:border-[10px] sm:border-[#14100e] sm:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)]">
          <div className="no-scrollbar h-full w-full overflow-y-auto overflow-x-hidden bg-white">
            <Template key={id} />
          </div>
          <button onClick={onClose} className="absolute right-3 top-3 z-50 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80 sm:hidden" aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        {/* Controls desktop */}
        <div className="hidden w-14 flex-col items-center gap-3 sm:flex lg:w-auto">
          <button onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20" aria-label="Tutup demo">
            <X size={20} />
          </button>
          <button onClick={() => onChange(prev.id)} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20" title={prev.name} aria-label="Desain sebelumnya">
            <ArrowLeft size={18} />
          </button>
          <button onClick={() => onChange(next.id)} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20" title={next.name} aria-label="Desain berikutnya">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
