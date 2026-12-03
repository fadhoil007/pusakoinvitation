import { Crown, Flag, Maximize2, MessageCircle, Palette, ScrollText, Sprout, Landmark } from "lucide-react";
import { PhoneFrame } from "./PhoneFrame";
import MinangTemplate from "../templates/minang/MinangTemplate";
import { OrnamentDivider, RumahGadang, SongketBand, SongketPattern } from "../templates/minang/art";
import { waLink } from "../config";
import type { TemplateId } from "../types";

const meanings = [
  { icon: Landmark, title: "Rumah Gadang", text: "Atap gonjong menyerupai tanduk kerbau, lambang kemenangan dan kebesaran adat Minangkabau." },
  { icon: Sprout, title: "Pucuak Rabuang", text: "Motif tunas bambu pada songket. Filosofi hidup: berguna sejak kecil hingga dewasa." },
  { icon: Flag, title: "Warna Marawa", text: "Merah keberanian, kuning keagungan, hitam keteguhan. Palet resmi yang kami pakai di seluruh desain." },
];

const features = [
  { icon: Crown, t: "Bukak Undangan", d: "Cover interaktif ala pintu Rumah Gadang" },
  { icon: ScrollText, t: "Prosesi Adat Lengkap", d: "Maminang, Malam Bainai, Baralek, Manjalang Mintuo" },
  { icon: Palette, t: "Bahasa Minang", d: "Salam & petatah-petitih, bisa campur Indonesia" },
];

export function MinangShowcase({ onOpen }: { onOpen: (id: TemplateId) => void }) {
  return (
    <section id="unggulan" className="relative overflow-hidden bg-rendang py-24 text-gading">
      <SongketPattern className="pointer-events-none absolute inset-0" opacity={0.06} />
      <div className="absolute inset-x-0 top-0"><SongketBand bg="#4a0b0d" height={32} /></div>
      <div className="absolute inset-x-0 bottom-0"><SongketBand bg="#4a0b0d" height={32} /></div>
      <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-marawa/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 pt-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_auto]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-emas/15 px-4 py-1.5 font-cinzel text-[11px] font-semibold uppercase tracking-[0.25em] text-emas-light ring-1 ring-emas/40">
              ★ Karya Unggulan · Desain Terbaik Kami
            </span>
            <h2 className="mt-6 font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              <span className="font-script text-6xl font-normal text-emas-light sm:text-7xl lg:text-8xl">Pusako</span>
              <br />Baralek Gadang
            </h2>
            <OrnamentDivider className="mt-5" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gading/75">
              Undangan pernikahan adat Minangkabau yang kami rancang dengan penuh hormat pada budaya. Setiap garis, warna, dan motif punya makna. Bukan sekadar hiasan.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {features.map((f) => (
                <div key={f.t} className="rounded-2xl border border-emas/25 bg-black/20 p-4 backdrop-blur-sm">
                  <f.icon size={20} className="text-emas-light" />
                  <p className="mt-2 text-sm font-semibold">{f.t}</p>
                  <p className="mt-1 text-xs leading-relaxed text-gading/60">{f.d}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {meanings.map((m) => (
                <div key={m.title}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emas-light to-emas text-rendang"><m.icon size={18} /></div>
                  <h3 className="mt-3 font-cinzel text-sm font-semibold uppercase tracking-wider text-emas-light">{m.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-gading/65">{m.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <button onClick={() => onOpen("minang")} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-emas-light to-emas px-7 py-3.5 text-sm font-bold text-rendang transition hover:-translate-y-0.5 hover:brightness-110">
                <Maximize2 size={16} /> Buka Layar Penuh
              </button>
              <a href={waLink('Halo Pusako Invitation, saya tertarik dengan desain "Pusako Baralek" (Adat Minang).')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-emas/50 px-7 py-3.5 text-sm font-semibold text-emas-light transition hover:bg-emas/10">
                <MessageCircle size={16} /> Pesan Adat Minang
              </a>
            </div>
          </div>

          <div className="relative mx-auto">
            <div className="absolute inset-0 -z-0 scale-110 rounded-full bg-emas/10 blur-3xl" />
            <RumahGadang className="absolute -left-24 -top-16 hidden w-60 -rotate-6 opacity-20 xl:block" />
            <PhoneFrame className="relative border-[#2a1210] ring-emas/30">
              <MinangTemplate />
            </PhoneFrame>
            <p className="mt-5 text-center text-xs text-gading/50">↑ Demo langsung. Klik “Bukak Undangan” lalu scroll.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
