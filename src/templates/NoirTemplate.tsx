import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Countdown, CopyButton, Reveal, RsvpForm } from "./shared";
import { pexels } from "../config";
import { cn } from "../utils/cn";

const img = {
  hero: pexels(29237378, 800, 1100),
  a: pexels(36513942, 600, 750, "png"),
  b: pexels(26960744, 600, 750),
  c: pexels(27008972, 600, 750),
};

function Marquee({ text, invert }: { text: string; invert?: boolean }) {
  const row = Array.from({ length: 6 }).map((_, i) => <span key={i} className="mx-4">{text} ✦</span>);
  return (
    <div className={cn("overflow-hidden border-y py-2 font-grotesk text-[11px] font-semibold uppercase tracking-[0.3em]", invert ? "border-white bg-white text-black" : "border-black bg-black text-white")}>
      <div className="flex w-max animate-marquee whitespace-nowrap">{row}{row}</div>
    </div>
  );
}

function Num({ n, label }: { n: string; label: string }) {
  return (
    <div className="mb-5 flex items-end justify-between border-b border-current pb-2 font-grotesk">
      <span className="text-[11px] font-semibold uppercase tracking-[0.3em]">{label}</span>
      <span className="text-[11px]">({n})</span>
    </div>
  );
}

export default function NoirTemplate() {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <div className="relative flex h-full flex-col justify-between overflow-hidden bg-black p-6 text-white">
        <img src={img.hero} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60 grayscale" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60" />
        <div className="relative flex items-center justify-between font-grotesk text-[11px] font-semibold uppercase tracking-[0.3em]">
          <span>Wedding Invitation</span><span>07.02.27</span>
        </div>
        <div className="relative">
          <h1 className="font-grotesk text-[84px] font-bold uppercase leading-[0.82] tracking-tighter">Arga<br /><span className="font-instrument text-[70px] font-normal normal-case italic tracking-normal">and</span><br />Bianca</h1>
          <p className="mt-5 font-grotesk text-[11px] uppercase tracking-[0.25em] text-white/70">Kepada Yth. — Tamu Undangan</p>
          <button onClick={() => setOpen(true)} className="mt-3 flex w-full items-center justify-between border border-white px-5 py-4 font-grotesk text-xs font-semibold uppercase tracking-[0.25em] transition hover:bg-white hover:text-black active:scale-[0.98]">
            Open Invitation <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F4F0] font-grotesk text-black">
      <header className="relative bg-black px-6 pb-8 pt-6 text-white">
        <div className="flex justify-between text-[11px] font-semibold uppercase tracking-[0.3em]"><span>A & B</span><span>Jakarta, ID</span></div>
        <h1 className="mt-16 text-[92px] font-bold uppercase leading-[0.8] tracking-tighter">We<br />Do.</h1>
        <img src={img.a} alt="" className="mt-8 h-72 w-full object-cover grayscale" />
        <p className="mt-4 font-instrument text-2xl italic">07 February 2027 — Sunday</p>
      </header>
      <Marquee text="ARGA & BIANCA — SAVE THE DATE" invert />

      <section className="px-6 py-12">
        <Num n="01" label="Kata Pengantar" />
        <Reveal><p className="font-instrument text-[28px] leading-[1.15]">Dua orang, satu keputusan sederhana: <em>menua bersama.</em> Dengan hormat, kami mengundang Anda untuk menjadi saksi hari itu.</p></Reveal>
      </section>

      <section className="px-6 pb-12">
        <Num n="02" label="Mempelai" />
        <div className="space-y-8">
          {[{ n: "Arga Mahendra", r: "Putra Bapak Rudi & Ibu Maya", i: img.b }, { n: "Bianca Kirana", r: "Putri Bapak Dani & Ibu Lestari", i: img.c }].map((p, i) => (
            <Reveal key={p.n}>
              <div className={cn("flex gap-4", i % 2 && "flex-row-reverse text-right")}>
                <img src={p.i} alt={p.n} className="h-48 w-36 shrink-0 object-cover grayscale" loading="lazy" />
                <div className="flex flex-col justify-end">
                  <p className="text-[11px] uppercase tracking-[0.3em] text-black/50">{i ? "The Bride" : "The Groom"}</p>
                  <h3 className="mt-1 text-3xl font-bold uppercase leading-none tracking-tight">{p.n.split(" ")[0]}<br /><span className="font-instrument text-2xl font-normal normal-case italic">{p.n.split(" ")[1]}</span></h3>
                  <p className="mt-2 text-[12px] text-black/60">{p.r}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-black px-6 py-12 text-white">
        <Num n="03" label="Countdown" />
        <Countdown target="2027-02-07T10:00:00+07:00" labels={["Days", "Hrs", "Min", "Sec"]} boxClass="border border-white/40" numClass="text-4xl tracking-tighter" labelClass="text-white/60" wrapClass="gap-2" />
      </section>

      <section className="px-6 py-12">
        <Num n="04" label="Rundown" />
        <div className="divide-y divide-black border-y border-black">
          {[["10:00", "Akad Nikah", "Ballroom Lt. 3"], ["12:00", "Resepsi", "Grand Ballroom"], ["14:30", "Photo Session", "Rooftop Garden"], ["16:00", "Closing", "Lobby Utama"]].map(([t, a, p]) => (
            <Reveal key={t}><div className="flex items-baseline justify-between py-4"><span className="w-20 text-2xl font-bold tracking-tighter">{t}</span><span className="flex-1 font-instrument text-2xl italic">{a}</span><span className="text-[11px] uppercase tracking-wider text-black/50">{p}</span></div></Reveal>
          ))}
        </div>
        <div className="mt-6 border border-black p-5">
          <p className="text-[11px] uppercase tracking-[0.3em] text-black/50">Venue</p>
          <h3 className="mt-1 text-2xl font-bold uppercase tracking-tight">The Mulia Hall</h3>
          <p className="mt-1 text-[13px] text-black/70">Jl. Asia Afrika No. 1, Jakarta Pusat</p>
          <a href="https://www.google.com/maps/search/?api=1&query=Jakarta+Pusat" target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-between bg-black px-4 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-white">Get Directions <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <Marquee text="LOVE · COMMITMENT · FOREVER" />

      <section className="px-6 py-12">
        <Num n="05" label="Gift" />
        <div className="flex items-center justify-between border border-black p-4">
          <div><p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-black/50">Mandiri</p><p className="text-2xl font-bold tracking-tighter">1560 0012 3456</p><p className="text-[12px] text-black/60">Arga Mahendra</p></div>
          <CopyButton value="156000123456" className="bg-black px-3 py-2 text-white" label="Copy" />
        </div>
      </section>

      <section className="px-6 pb-12">
        <Num n="06" label="RSVP" />
        <RsvpForm
          options={["Attending", "Not Attending"]}
          submitLabel="Send Wishes"
          thanksText="Thank you — your wishes were sent."
          initialWishes={[{ name: "Kevin", text: "Congrats bro! Can't wait to celebrate with you both.", status: "Attending" }]}
          classes={{ label: "text-black/60", input: "border border-black bg-transparent", button: "bg-black text-white uppercase tracking-[0.25em]", wish: "border border-black/80", wishName: "uppercase tracking-tight", thanks: "text-black" }}
        />
      </section>

      <footer className="bg-black px-6 py-12 text-center text-white">
        <p className="font-instrument text-4xl italic">Thank you.</p>
        <p className="mt-2 text-[11px] uppercase tracking-[0.3em] text-white/50">Arga & Bianca · 07.02.2027</p>
        <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-white/30">Pusako Invitation</p>
      </footer>
    </div>
  );
}
