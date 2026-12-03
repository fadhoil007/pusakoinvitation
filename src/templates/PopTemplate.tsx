import { useState, type ReactNode } from "react";
import { Heart, MapPin, Sparkles, Star } from "lucide-react";
import { Countdown, CopyButton, Reveal, RsvpForm } from "./shared";
import { pexels } from "../config";
import { cn } from "../utils/cn";

const PEACH = "#FFD9C7";
const CORAL = "#FF8A6B";
const MINT = "#BDEBD6";
const INK = "#2C2A4A";
const BUTTER = "#FFE9A8";

const img = {
  hero: pexels(752805, 700, 900),
  a: pexels(29187302, 500, 600),
  b: pexels(39911088, 500, 600),
  c: pexels(4639481, 500, 600),
};

const box = "border-[3px] border-[#2C2A4A] shadow-[5px_5px_0_#2C2A4A]";

function Sticker({ children, className, rotate = -6 }: { children: ReactNode; className?: string; rotate?: number }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border-[3px] border-[#2C2A4A] px-3 py-1 font-fredoka text-xs font-semibold shadow-[3px_3px_0_#2C2A4A]", className)} style={{ transform: `rotate(${rotate}deg)` }}>
      {children}
    </span>
  );
}

function H({ children, color = INK }: { children: ReactNode; color?: string }) {
  return <h2 className="mb-6 text-center font-dmserif text-4xl" style={{ color }}>{children}</h2>;
}

export default function PopTemplate() {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <div className="relative flex h-full flex-col items-center justify-center overflow-hidden px-7 text-center font-fredoka" style={{ background: PEACH, color: INK }}>
        <div className="absolute -left-10 top-16 h-32 w-32 rounded-full" style={{ background: MINT }} />
        <div className="absolute -right-8 bottom-24 h-40 w-40 rounded-full" style={{ background: BUTTER }} />
        <Star className="absolute right-8 top-14 animate-float" size={34} fill={CORAL} stroke={INK} strokeWidth={2.5} />
        <Heart className="absolute bottom-16 left-8 animate-float-slow" size={30} fill={CORAL} stroke={INK} strokeWidth={2.5} />
        <Sticker className="relative bg-white" rotate={-5}><Sparkles size={13} /> save the date!</Sticker>
        <div className={cn("relative mt-5 rotate-3 bg-white p-2.5 pb-10", box)}>
          <img src={img.hero} alt="Kenzo dan Mika" className="h-56 w-44 object-cover" />
          <p className="absolute bottom-2 left-0 right-0 font-caveat text-2xl font-bold">kenzo + mika ♥</p>
        </div>
        <h1 className="relative mt-7 font-dmserif text-5xl leading-none">Kenzo <span style={{ color: CORAL }}>&</span> Mika</h1>
        <p className="relative mt-2 font-caveat text-2xl font-bold">24 Oktober 2026</p>
        <button onClick={() => setOpen(true)} className={cn("relative mt-6 rounded-full px-8 py-3 text-sm font-semibold transition active:translate-x-[3px] active:translate-y-[3px] active:shadow-none", box)} style={{ background: CORAL, color: "#fff" }}>
          Buka Undangan 💌
        </button>
      </div>
    );
  }

  return (
    <div className="font-fredoka" style={{ background: PEACH, color: INK }}>
      <header className="relative overflow-hidden px-6 pb-12 pt-12 text-center">
        <Sticker className="bg-white" rotate={-4}>we’re getting married!</Sticker>
        <h1 className="mt-4 font-dmserif text-7xl leading-[0.9]">Kenzo<br /><span className="font-caveat text-5xl" style={{ color: CORAL }}>plus</span><br />Mika</h1>
        <div className={cn("mx-auto mt-7 w-56 -rotate-3 bg-white p-2.5 pb-9", box)}>
          <img src={img.a} alt="" className="h-52 w-full object-cover" />
          <p className="mt-1 font-caveat text-xl font-bold">best day ever, soon!</p>
        </div>
        <Sticker className="mt-6" rotate={3}><span style={{ background: BUTTER }} className="-mx-3 rounded-full px-3 py-1">Sabtu · 24 · 10 · 2026</span></Sticker>
      </header>

      <section className="px-6 py-10" style={{ background: MINT }}>
        <Reveal>
          <div className={cn("bg-white p-6 text-center", box)}>
            <p className="font-caveat text-2xl font-bold" style={{ color: CORAL }}>hai, kamu!</p>
            <p className="mt-2 text-[15px] leading-relaxed">Kami akan menikah dan pestanya bakal seru banget kalau ada kamu. Yuk, datang, makan enak, foto-foto, dan rayakan bareng kami!</p>
          </div>
        </Reveal>
      </section>

      <section className="px-6 py-12">
        <H>Siapa Kami?</H>
        <div className="grid grid-cols-2 gap-5">
          {[{ n: "Kenzo", f: "Kenzo Wibisono", r: "anak Bpk. Teguh & Ibu Ani", i: img.b, c: BUTTER, rot: "-rotate-3" }, { n: "Mika", f: "Mikayla Putri", r: "anak Bpk. Adi & Ibu Tuti", i: img.c, c: MINT, rot: "rotate-3" }].map((p) => (
            <Reveal key={p.n}>
              <div className={cn("p-2.5 text-center", p.rot, box)} style={{ background: p.c }}>
                <img src={p.i} alt={p.n} className="h-36 w-full border-[3px] border-[#2C2A4A] object-cover" loading="lazy" />
                <h3 className="mt-2 font-dmserif text-2xl">{p.n}</h3>
                <p className="text-[11px] font-semibold">{p.f}</p>
                <p className="font-caveat text-lg font-bold leading-tight">{p.r}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 py-10" style={{ background: INK, color: "#fff" }}>
        <H color={BUTTER}>Tinggal Berapa Hari?</H>
        <Countdown target="2026-10-24T10:00:00+07:00" boxClass="rounded-2xl border-[3px] border-white bg-[#FF8A6B]" numClass="font-dmserif text-3xl" labelClass="text-[9px] font-semibold" wrapClass="gap-2.5" />
      </section>

      <section className="px-6 py-12">
        <H>Catat Ya!</H>
        <div className="space-y-5">
          {[{ t: "Akad", time: "10.00 WIB", c: BUTTER }, { t: "Pesta Resepsi", time: "12.00 – 15.00 WIB", c: MINT }].map((e, i) => (
            <Reveal key={e.t}>
              <div className={cn("p-5", i ? "rotate-1" : "-rotate-1", box)} style={{ background: e.c }}>
                <h3 className="font-dmserif text-3xl">{e.t}</h3>
                <p className="mt-1 text-[15px] font-medium">Sabtu, 24 Oktober 2026</p>
                <p className="font-caveat text-2xl font-bold">{e.time}</p>
              </div>
            </Reveal>
          ))}
          <div className={cn("bg-white p-5 text-center", box)}>
            <MapPin className="mx-auto" fill={CORAL} stroke={INK} strokeWidth={2.5} />
            <h3 className="mt-1 font-dmserif text-2xl">Kebun Kopi Loka</h3>
            <p className="text-[14px]">Jl. Dago Pakar No. 21, Bandung</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Dago+Pakar+Bandung" target="_blank" rel="noreferrer" className={cn("mt-4 inline-block rounded-full px-6 py-2.5 text-sm font-semibold", box)} style={{ background: CORAL, color: "#fff" }}>Cek Lokasi</a>
          </div>
        </div>
      </section>

      <section className="px-6 pb-12">
        <H>Foto-foto Lucu</H>
        <div className="grid grid-cols-2 gap-4">
          {[img.b, img.hero, img.c, img.a].map((s, i) => (
            <Reveal key={i} delay={i * 60}><img src={s} alt="" className={cn("h-40 w-full border-[3px] border-[#2C2A4A] object-cover shadow-[4px_4px_0_#2C2A4A]", i % 2 ? "rotate-2" : "-rotate-2")} loading="lazy" /></Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 py-10" style={{ background: BUTTER }}>
        <H>Mau Kasih Kado?</H>
        <div className={cn("flex items-center justify-between bg-white p-4", box)}>
          <div><p className="text-xs font-bold" style={{ color: CORAL }}>GoPay / Dana</p><p className="font-dmserif text-xl">0812 3456 7890</p><p className="text-[12px]">a.n. Mikayla Putri</p></div>
          <CopyButton value="081234567890" className="rounded-full border-[3px] border-[#2C2A4A] bg-[#BDEBD6] px-3 py-1.5" />
        </div>
      </section>

      <section className="px-6 py-12">
        <H>Datang Nggak Nih?</H>
        <RsvpForm
          options={["Pasti datang!", "Maaf, nggak bisa :(", "Lihat nanti"]}
          submitLabel="Kirim 💌"
          thanksText="Yeay, terima kasih! 🎉"
          initialWishes={[{ name: "Geng Kantin", text: "Wah akhirnya! Selamat ya, kita datang bawa semua squad!", status: "Pasti datang!" }]}
          classes={{ label: "font-semibold", input: "rounded-xl border-[3px] border-[#2C2A4A] bg-white", button: "rounded-full border-[3px] border-[#2C2A4A] bg-[#FF8A6B] text-white shadow-[4px_4px_0_#2C2A4A]", wish: "rounded-2xl border-[3px] border-[#2C2A4A] bg-white shadow-[3px_3px_0_#2C2A4A]", wishName: "font-dmserif text-lg", thanks: "font-semibold" }}
        />
      </section>

      <footer className="px-6 py-12 text-center" style={{ background: CORAL, color: "#fff" }}>
        <p className="font-caveat text-3xl font-bold">sampai ketemu di hari H!</p>
        <p className="mt-1 font-dmserif text-5xl">Kenzo & Mika</p>
        <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.3em] opacity-70">Pusako Invitation</p>
      </footer>
    </div>
  );
}
