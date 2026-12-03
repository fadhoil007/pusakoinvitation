import { useMemo, useState, type ReactNode } from "react";
import { MapPin, Moon } from "lucide-react";
import { Countdown, CopyButton, Reveal, RsvpForm } from "./shared";
import { pexels } from "../config";

const NAVY = "#0E1330";
const INDIGO = "#2B3270";
const LAV = "#B9B6F2";
const MIST = "#E9E7FF";

const img = {
  hero: pexels(27140146, 800, 1100),
  a: pexels(39297573, 500, 650),
  b: pexels(32113397, 500, 650),
  c: pexels(33412340, 500, 650),
};

function Stars({ count = 40, seed = 7 }: { count?: number; seed?: number }) {
  const stars = useMemo(() => {
    let s = seed;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: count }).map(() => ({
      x: rnd() * 100, y: rnd() * 100, size: 1 + rnd() * 2.2, delay: rnd() * 3, dur: 2 + rnd() * 3,
    }));
  }, [count, seed]);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {stars.map((st, i) => (
        <span key={i} className="absolute rounded-full bg-white animate-twinkle" style={{ left: `${st.x}%`, top: `${st.y}%`, width: st.size, height: st.size, animationDelay: `${st.delay}s`, animationDuration: `${st.dur}s` }} />
      ))}
    </div>
  );
}

const silver = { backgroundImage: `linear-gradient(135deg, #fff, ${LAV} 60%, #8F8BE0)`, WebkitBackgroundClip: "text", color: "transparent" } as const;

function Block({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`relative overflow-hidden px-6 py-14 ${className}`}><Stars count={18} seed={13} /><div className="relative">{children}</div></section>;
}

function H({ sub, title }: { sub: string; title: string }) {
  return (
    <div className="mb-7 text-center">
      <p className="text-[10px] uppercase tracking-[0.45em]" style={{ color: LAV }}>{sub}</p>
      <h2 className="mt-2 font-vibes text-5xl" style={silver}>{title}</h2>
    </div>
  );
}

export default function CelestialTemplate() {
  const [open, setOpen] = useState(false);
  const glass = "rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-sm";

  if (!open) {
    return (
      <div className="relative flex h-full flex-col items-center justify-between overflow-hidden px-8 py-14 text-center text-white" style={{ background: `radial-gradient(120% 80% at 50% 0%, ${INDIGO}, ${NAVY} 60%, #070918)` }}>
        <Stars count={60} seed={11} />
        <Moon className="absolute right-8 top-10 animate-float-slow" size={34} style={{ color: MIST }} fill={MIST} />
        <p className="relative text-[10px] uppercase tracking-[0.5em]" style={{ color: LAV }}>Our wedding</p>
        <div className="relative">
          <div className="mx-auto h-64 w-48 overflow-hidden rounded-[999px] border border-white/30 p-1.5 shadow-[0_0_60px_rgba(185,182,242,0.35)]">
            <img src={img.hero} alt="Reyhan dan Zahra" className="h-full w-full rounded-[999px] object-cover" />
          </div>
          <h1 className="mt-6 font-vibes text-6xl leading-none" style={silver}>Reyhan<br />& Zahra</h1>
          <p className="mt-3 text-xs tracking-[0.35em]" style={{ color: MIST }}>28 · NOVEMBER · 2026</p>
        </div>
        <button onClick={() => setOpen(true)} className="relative rounded-full border border-white/40 bg-white/10 px-8 py-3 text-xs font-semibold uppercase tracking-[0.3em] backdrop-blur transition active:scale-95 hover:bg-white/20">
          Buka Undangan
        </button>
      </div>
    );
  }

  return (
    <div className="font-display text-white" style={{ background: `linear-gradient(180deg, ${NAVY}, #0A0E26 50%, #070918)` }}>
      <header className="relative flex min-h-[560px] flex-col items-center justify-end overflow-hidden px-6 pb-12 text-center">
        <img src={img.hero} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${NAVY}, transparent 40%, ${NAVY})` }} />
        <Stars count={35} seed={5} />
        <div className="relative">
          <p className="text-[10px] uppercase tracking-[0.5em]" style={{ color: LAV }}>Together with their families</p>
          <h1 className="mt-3 font-vibes text-7xl leading-[0.95]" style={silver}>Reyhan<br />& Zahra</h1>
          <p className="mt-4 text-sm tracking-[0.3em]" style={{ color: MIST }}>SABTU, 28 NOVEMBER 2026</p>
        </div>
      </header>

      <Block className="text-center">
        <Reveal>
          <p className="text-xl italic leading-relaxed" style={{ color: MIST }}>“Di antara jutaan bintang, aku menemukan satu yang membuatku ingin pulang.”</p>
          <p className="mx-auto mt-6 max-w-xs text-[16px] leading-relaxed text-white/75">Dengan penuh syukur, kami mengundang Anda untuk menyaksikan awal perjalanan kami di bawah langit yang sama.</p>
        </Reveal>
      </Block>

      <Block>
        <H sub="The Couple" title="Mempelai" />
        <div className="space-y-5">
          {[{ n: "Reyhan Alfarizi", p: "Putra Bapak Ahmad & Ibu Nurul", i: img.a }, { n: "Zahra Khairunnisa", p: "Putri Bapak Faisal & Ibu Rahma", i: img.b }].map((c) => (
            <Reveal key={c.n}>
              <div className={`${glass} flex items-center gap-4 p-4`}>
                <img src={c.i} alt={c.n} className="h-28 w-24 shrink-0 rounded-full object-cover" loading="lazy" />
                <div><h3 className="font-vibes text-3xl" style={silver}>{c.n}</h3><p className="mt-1 text-[14px] text-white/70">{c.p}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </Block>

      <Block>
        <H sub="Counting the stars" title="Hitung Mundur" />
        <Countdown target="2026-11-28T19:00:00+07:00" boxClass={`${glass} !rounded-2xl`} numClass="font-display text-3xl" labelClass="text-[9px]" />
      </Block>

      <Block>
        <H sub="The Event" title="Waktu & Tempat" />
        <div className={`${glass} p-6 text-center`}>
          <Moon className="mx-auto" size={22} style={{ color: LAV }} />
          <h3 className="mt-3 font-vibes text-4xl" style={silver}>Resepsi Malam</h3>
          <p className="mt-3 text-[16px]">Sabtu, 28 November 2026</p>
          <p className="text-[16px] text-white/70">Pukul 19.00 – 22.00 WIB</p>
          <div className="mx-auto my-4 h-px w-16 bg-white/25" />
          <p className="flex items-center justify-center gap-1.5 text-lg"><MapPin size={15} style={{ color: LAV }} /> Skyline Rooftop Venue</p>
          <p className="text-[14px] text-white/60">Jl. Pantai Indah No. 5, Surabaya</p>
          <a href="https://www.google.com/maps/search/?api=1&query=Surabaya" target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.25em]" style={{ background: `linear-gradient(135deg, #fff, ${LAV})`, color: NAVY }}>Petunjuk Arah</a>
        </div>
      </Block>

      <Block>
        <H sub="Gallery" title="Momen Kami" />
        <div className="grid grid-cols-2 gap-2.5">
          {[img.c, img.a, img.b, img.hero].map((s, i) => (
            <Reveal key={i} delay={i * 70}><img src={s} alt="" className={`h-44 w-full object-cover ${i % 2 ? "rounded-t-[80px] rounded-b-xl" : "rounded-b-[80px] rounded-t-xl"}`} loading="lazy" /></Reveal>
          ))}
        </div>
      </Block>

      <Block>
        <H sub="Wedding Gift" title="Tanda Kasih" />
        <div className={`${glass} flex items-center justify-between p-5`}>
          <div><p className="text-[11px] font-semibold tracking-[0.3em]" style={{ color: LAV }}>BNI</p><p className="text-xl tracking-wider">0987 6543 21</p><p className="text-[13px] text-white/60">a.n. Reyhan Alfarizi</p></div>
          <CopyButton value="0987654321" className="rounded-full bg-white/15 px-3 py-2 text-white" />
        </div>
      </Block>

      <Block>
        <H sub="RSVP" title="Ucapan & Doa" />
        <RsvpForm
          initialWishes={[{ name: "Sahabat Kuliah", text: "Semoga cinta kalian seluas semesta. Selamat ya!", status: "Hadir" }]}
          classes={{ label: "text-white/60", input: "rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-white/40", button: "rounded-full bg-gradient-to-br from-white to-[#B9B6F2] text-[#0E1330] uppercase tracking-[0.25em]", wish: "rounded-2xl border border-white/15 bg-white/[0.06]", wishName: "text-[#E9E7FF]", wishText: "text-white/80", thanks: "text-[#B9B6F2]" }}
        />
      </Block>

      <footer className="relative overflow-hidden px-6 py-14 text-center">
        <Stars count={30} seed={21} />
        <div className="relative">
          <p className="font-vibes text-5xl" style={silver}>Reyhan & Zahra</p>
          <p className="mx-auto mt-3 max-w-xs text-[15px] italic text-white/70">Terima kasih telah menjadi bagian dari bintang-bintang kami.</p>
          <p className="mt-8 text-[10px] uppercase tracking-[0.35em] text-white/35">Pusako Invitation</p>
        </div>
      </footer>
    </div>
  );
}
