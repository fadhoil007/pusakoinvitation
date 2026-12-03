import { useState, type ReactNode } from "react";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Countdown, CopyButton, Reveal, RsvpForm } from "./shared";
import { pexels } from "../config";

const LINEN = "#F6F1E7";
const SAGE = "#8A9A78";
const SAGE_L = "#DDE5D3";
const DEEP = "#3F4A35";

const img = {
  hero: pexels(32113387, 800, 1100),
  a: pexels(4753767, 500, 600),
  b: pexels(16529712, 500, 700),
  c: pexels(27731413, 500, 600),
  d: pexels(32113397, 500, 700),
  e: pexels(39297573, 500, 600),
};

function Branch({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  const leaves: Array<[number, number, number]> = [
    [58, 170, -35], [62, 150, 40], [60, 125, -38], [64, 100, 38], [58, 75, -36], [54, 50, 36], [51, 28, -30],
  ];
  return (
    <svg viewBox="0 0 120 200" className={className} style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden="true">
      <path d="M60 200 C58 140 70 80 50 10" fill="none" stroke="#6F7F5E" strokeWidth="2" strokeLinecap="round" />
      {leaves.map(([x, y, r], i) => (
        <ellipse key={i} cx={x + (r < 0 ? -16 : 16)} cy={y} rx="16" ry="6.5" transform={`rotate(${r} ${x} ${y})`} fill={i % 2 ? SAGE : "#A5B391"} opacity="0.95" />
      ))}
    </svg>
  );
}

function Title({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div className="mb-7 text-center">
      {sub && <p className="text-[11px] uppercase tracking-[0.35em]" style={{ color: SAGE }}>{sub}</p>}
      <h2 className="mt-1 font-display text-4xl italic" style={{ color: DEEP }}>{children}</h2>
    </div>
  );
}

export default function SageTemplate() {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <div className="relative flex h-full flex-col items-center justify-center overflow-hidden px-8 text-center" style={{ background: SAGE_L, color: DEEP }}>
        <Branch className="absolute -left-4 -top-2 h-52 w-32 rotate-[20deg]" />
        <Branch flip className="absolute -right-4 -top-2 h-52 w-32 -rotate-[20deg]" />
        <Branch className="absolute -bottom-10 -left-6 h-44 w-28 rotate-[160deg]" />
        <Branch flip className="absolute -bottom-10 -right-6 h-44 w-28 -rotate-[160deg]" />
        <p className="relative text-[11px] uppercase tracking-[0.4em]">The Wedding of</p>
        <div className="relative mt-5 h-72 w-52 overflow-hidden rounded-t-full border-4 border-white/70 shadow-xl">
          <img src={img.hero} alt="Dimas dan Laras" className="h-full w-full object-cover" />
        </div>
        <h1 className="relative mt-6 font-display text-5xl italic leading-none">Dimas <span style={{ color: SAGE }}>&</span> Laras</h1>
        <p className="relative mt-3 text-xs tracking-[0.3em]">14 MARET 2027</p>
        <button onClick={() => setOpen(true)} className="relative mt-7 rounded-full px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg transition active:scale-95" style={{ background: DEEP }}>
          Buka Undangan
        </button>
      </div>
    );
  }

  const card = "rounded-3xl bg-white/70 p-6 shadow-sm ring-1 ring-[#8A9A78]/25";

  return (
    <div className="font-display" style={{ background: LINEN, color: DEEP }}>
      <header className="relative overflow-hidden px-6 pb-12 pt-14 text-center" style={{ background: SAGE_L }}>
        <Branch className="absolute -left-6 top-0 h-48 w-28 rotate-[15deg] opacity-80" />
        <Branch flip className="absolute -right-6 top-0 h-48 w-28 -rotate-[15deg] opacity-80" />
        <p className="relative text-[11px] uppercase tracking-[0.4em]">We’re getting married</p>
        <h1 className="relative mt-3 text-6xl italic leading-[0.95]">Dimas<br /><span className="text-3xl" style={{ color: SAGE }}>&</span><br />Laras</h1>
        <p className="relative mt-5 text-sm tracking-[0.3em]">MINGGU · 14 · 03 · 2027</p>
      </header>

      <section className="px-7 py-14 text-center">
        <Reveal>
          <p className="text-lg italic leading-relaxed">“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan dari jenismu sendiri, agar kamu merasa tenteram kepadanya.”</p>
          <p className="mt-3 text-xs uppercase tracking-[0.3em]" style={{ color: SAGE }}>QS. Ar-Rum : 21</p>
        </Reveal>
      </section>

      <section className="px-6 pb-14">
        <Title sub="Mempelai">Dua Hati, Satu Cerita</Title>
        <div className="grid grid-cols-2 gap-4 text-center">
          {[{ n: "Dimas Aditya", r: "Putra Bpk. Hendra & Ibu Sari", i: img.b }, { n: "Larasati Putri", r: "Putri Bpk. Wahyu & Ibu Dewi", i: img.d }].map((p) => (
            <Reveal key={p.n}>
              <div className="overflow-hidden rounded-t-full ring-4 ring-white"><img src={p.i} alt={p.n} className="h-48 w-full object-cover" loading="lazy" /></div>
              <h3 className="mt-3 text-2xl italic">{p.n}</h3>
              <p className="text-[13px] opacity-70">{p.r}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 pb-14">
        <Title sub="Perjalanan">Kisah Kami</Title>
        <div className="space-y-4">
          {[["2019", "Bertemu di perpustakaan kampus, saling pinjam buku yang sama."], ["2023", "Lamaran kecil di taman belakang rumah, ditemani keluarga."], ["2027", "Memulai lembaran baru sebagai suami dan istri."]].map(([y, t]) => (
            <Reveal key={y}>
              <div className="flex gap-4 rounded-2xl bg-white/60 p-4 ring-1 ring-[#8A9A78]/20">
                <span className="text-3xl italic" style={{ color: SAGE }}>{y}</span>
                <p className="text-[15px] leading-snug">{t}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 py-14" style={{ background: DEEP, color: LINEN }}>
        <Title sub="Menghitung hari"><span style={{ color: LINEN }}>Segera Tiba</span></Title>
        <Countdown target="2027-03-14T09:00:00+07:00" boxClass="rounded-2xl bg-white/10" numClass="font-display text-3xl" labelClass="text-[9px] opacity-80" />
      </section>

      <section className="px-6 py-14">
        <Title sub="Acara">Hari Bahagia</Title>
        <div className="space-y-4">
          {[{ t: "Akad Nikah", time: "09.00 – 10.00 WIB" }, { t: "Resepsi", time: "11.00 – 14.00 WIB" }].map((e) => (
            <Reveal key={e.t}>
              <div className={card + " text-center"}>
                <h3 className="text-3xl italic">{e.t}</h3>
                <p className="mt-3 flex items-center justify-center gap-2 text-[15px]"><CalendarDays size={15} style={{ color: SAGE }} /> Minggu, 14 Maret 2027</p>
                <p className="mt-1 flex items-center justify-center gap-2 text-[15px]"><Clock size={15} style={{ color: SAGE }} /> {e.time}</p>
              </div>
            </Reveal>
          ))}
          <div className={card + " text-center"}>
            <MapPin className="mx-auto" size={20} style={{ color: SAGE }} />
            <h3 className="mt-2 text-2xl italic">The Green Hall Garden</h3>
            <p className="mt-1 text-[14px] opacity-75">Jl. Taman Asri No. 8, Bandung, Jawa Barat</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Bandung" target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white" style={{ background: SAGE }}>Lihat Lokasi</a>
          </div>
        </div>
      </section>

      <section className="px-6 pb-14">
        <Title sub="Galeri">Momen Manis</Title>
        <div className="grid grid-cols-2 gap-2.5">
          {[img.a, img.e, img.b, img.c].map((s, i) => (
            <Reveal key={i} delay={i * 70}><img src={s} alt="" className={`w-full rounded-2xl object-cover ${i % 3 === 0 ? "h-52" : "h-40"}`} loading="lazy" /></Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 pb-14">
        <Title sub="Hadiah">Amplop Digital</Title>
        <div className={card + " flex items-center justify-between"}>
          <div><p className="text-xs font-semibold tracking-widest" style={{ color: SAGE }}>BCA</p><p className="text-xl tracking-wider">0123 456 789</p><p className="text-[13px] opacity-70">a.n. Dimas Aditya</p></div>
          <CopyButton value="0123456789" className="rounded-full bg-[#3F4A35] px-3 py-2 text-white" label="Salin" />
        </div>
      </section>

      <section className="px-6 pb-14">
        <Title sub="RSVP">Kirim Ucapan</Title>
        <RsvpForm
          initialWishes={[{ name: "Tante Rina", text: "Selamat menempuh hidup baru, semoga langgeng sampai kakek nenek!", status: "Hadir" }]}
          classes={{ label: "opacity-70", input: "rounded-xl bg-white ring-1 ring-[#8A9A78]/40 focus:ring-2", button: "rounded-full text-white bg-[#3F4A35]", wish: "rounded-2xl bg-white/70 ring-1 ring-[#8A9A78]/20", wishName: "italic text-lg", thanks: "text-[#3F4A35]" }}
        />
      </section>

      <footer className="relative overflow-hidden px-6 py-14 text-center" style={{ background: SAGE_L }}>
        <p className="text-[15px] italic leading-relaxed">Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
        <p className="mt-5 text-4xl italic">Dimas & Laras</p>
        <p className="mt-6 text-[10px] uppercase tracking-[0.3em] opacity-50">Pusako Invitation</p>
      </footer>
    </div>
  );
}
