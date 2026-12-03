import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { PhoneFrame } from "./PhoneFrame";
import { RumahGadang, SongketBand, SongketPattern, OrnamentDivider } from "../templates/minang/art";
import { portfolio } from "../data/portfolio";
import type { TemplateId } from "../types";

export function Hero({ onOpen }: { onOpen: (id: TemplateId) => void }) {
  const [, sage, noir] = portfolio;
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 lg:pb-28 lg:pt-40">
      <div className="absolute inset-0 bg-gradient-to-b from-[#f3e3c3] via-gading to-gading" />
      <SongketPattern className="pointer-events-none absolute inset-0" fg="#6B1215" opacity={0.045} />
      <div className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-emas/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-emas/50 bg-white/60 px-4 py-1.5 text-xs font-semibold text-gadang backdrop-blur">
            <Sparkles size={14} className="text-emas" /> Agency Undangan Pernikahan Digital
          </span>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] text-rendang sm:text-6xl lg:text-[5.4rem]">
            Menjaga <em className="font-medium text-marawa">pusako</em> cerita cinta, dalam satu undangan.
          </h1>
          <OrnamentDivider color="#C9962B" className="mt-6" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-lantak/70">
            Kami merancang undangan pernikahan digital yang indah, personal, dan siap sebar lewat WhatsApp. Mulai dari
            <strong className="font-semibold text-gadang"> desain adat Minangkabau </strong>
            yang kaya makna, sampai gaya modern sesuai kepribadian kalian.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button
              onClick={() => onOpen("minang")}
              className="group inline-flex items-center gap-2 rounded-full bg-rendang px-7 py-4 text-sm font-semibold text-emas-light shadow-xl shadow-rendang/25 transition hover:-translate-y-0.5 hover:bg-marawa"
            >
              <PlayCircle size={18} /> Lihat Demo Adat Minang
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </button>
            <a href="#portofolio" className="inline-flex items-center gap-2 rounded-full border-2 border-rendang/20 bg-white/50 px-7 py-4 text-sm font-semibold text-rendang transition hover:border-rendang">
              Semua Portofolio
            </a>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-emas/40 pt-7">
            {[["5", "Desain Eksklusif"], ["3–5", "Hari Pengerjaan"], ["100%", "Responsif di HP"]].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-4xl font-bold text-marawa">{n}</dt>
                <dd className="mt-1 text-xs font-medium uppercase tracking-wider text-lantak/55">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative mx-auto h-[640px] w-[310px]">
            <PhoneFrame className="animate-float-slow">
              <div className="relative flex h-full flex-col items-center justify-between overflow-hidden bg-[#3A080A] text-center text-gading">
                <SongketPattern className="absolute inset-0" opacity={0.1} />
                <div className="absolute inset-x-0 top-0"><SongketBand bg="#3A080A" height={30} /></div>
                <div className="absolute inset-x-0 bottom-0"><SongketBand bg="#3A080A" height={30} /></div>
                <div className="relative mt-16">
                  <p className="font-cinzel text-[10px] uppercase tracking-[0.4em] text-emas">Baralek Gadang</p>
                  <p className="mt-1 font-display text-sm italic opacity-75">Undangan Adat Minangkabau</p>
                </div>
                <div className="relative w-full px-5">
                  <RumahGadang className="mx-auto w-full" />
                  <p className="mt-4 font-script text-6xl leading-none text-emas-light">Rizky <span className="text-4xl text-emas">&</span> Annisa</p>
                  <p className="mt-3 font-cinzel text-[11px] tracking-[0.3em]">19 · 12 · 2026</p>
                </div>
                <div className="relative mb-14">
                  <span className="rounded-full bg-gradient-to-br from-emas-light to-emas px-7 py-2.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.25em] text-rendang">Bukak Undangan</span>
                </div>
              </div>
            </PhoneFrame>
          </div>

          <button onClick={() => onOpen("sage")} className="absolute -left-2 top-20 hidden w-36 animate-float rounded-2xl bg-white p-1.5 shadow-2xl ring-1 ring-black/5 transition hover:scale-105 sm:block lg:-left-10" aria-label="Lihat Sage & Linen">
            <img src={sage.cover} alt={sage.name} className="h-40 w-full rounded-xl object-cover" />
            <span className="block py-1.5 text-center font-display text-sm italic text-[#3F4A35]">{sage.name}</span>
          </button>
          <button onClick={() => onOpen("noir")} className="absolute -right-2 bottom-24 hidden w-36 animate-float-slow rounded-none bg-black p-1.5 shadow-2xl transition hover:scale-105 sm:block lg:-right-8" aria-label="Lihat Noir Editorial">
            <img src={noir.cover} alt={noir.name} className="h-40 w-full object-cover grayscale" />
            <span className="block py-1.5 text-center font-grotesk text-[10px] font-semibold uppercase tracking-[0.25em] text-white">{noir.name}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
