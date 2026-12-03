import { Check } from "lucide-react";
import { waLink } from "../config";
import { cn } from "../utils/cn";

const plans = [
  {
    name: "Basic",
    price: "149rb",
    desc: "Untuk undangan sederhana yang tetap cantik.",
    features: ["Pilih 1 dari 4 desain modern", "Cover + 6 section utama", "Galeri 4 foto", "Peta lokasi & countdown", "Masa aktif 3 bulan"],
  },
  {
    name: "Premium",
    price: "299rb",
    desc: "Paling banyak dipilih. Lengkap dan interaktif.",
    popular: true,
    features: ["Semua desain modern", "Galeri 8 foto + video", "RSVP & buku ucapan", "Link personal tamu (hingga 100)", "Musik latar & amplop digital", "Masa aktif 6 bulan"],
  },
  {
    name: "Adat Minang",
    price: "499rb",
    desc: "Desain unggulan Pusako Baralek, kustom penuh.",
    features: ["Desain Pusako Baralek", "Prosesi adat lengkap (maminang–manjalang)", "Teks Bahasa Minang & petatah-petitih", "Kustom warna & motif songket", "Link personal tamu tanpa batas", "Masa aktif 12 bulan"],
  },
];

export function Pricing() {
  return (
    <section id="paket" className="bg-gading py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.35em] text-marawa">Paket Harga</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-rendang sm:text-5xl">Transparan, tanpa biaya tersembunyi</h2>
        </div>
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p) => {
            const dark = p.popular;
            return (
              <div key={p.name} className={cn("relative flex flex-col rounded-3xl p-8 transition hover:-translate-y-1", dark ? "bg-rendang text-gading shadow-2xl shadow-rendang/30 lg:scale-105" : "bg-white ring-1 ring-emas/30")}>
                {p.popular && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-br from-emas-light to-emas px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-rendang">Terlaris</span>}
                <h3 className={cn("font-cinzel text-lg font-bold uppercase tracking-wider", dark ? "text-emas-light" : "text-marawa")}>{p.name}</h3>
                <p className={cn("mt-2 text-sm", dark ? "text-gading/65" : "text-lantak/60")}>{p.desc}</p>
                <p className="mt-6 flex items-baseline gap-1">
                  <span className={cn("text-sm font-medium", dark ? "text-gading/60" : "text-lantak/50")}>Rp</span>
                  <span className="font-display text-6xl font-bold">{p.price}</span>
                </p>
                <ul className="mt-7 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm">
                      <Check size={18} className={cn("mt-0.5 shrink-0", dark ? "text-emas-light" : "text-marawa")} />
                      <span className={dark ? "text-gading/85" : "text-lantak/75"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(`Halo Pusako Invitation, saya tertarik dengan paket ${p.name}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className={cn("mt-8 block rounded-full py-3.5 text-center text-sm font-bold transition", dark ? "bg-gradient-to-br from-emas-light to-emas text-rendang hover:brightness-110" : "bg-rendang text-emas-light hover:bg-marawa")}
                >
                  Pilih Paket {p.name}
                </a>
              </div>
            );
          })}
        </div>
        <p className="mt-8 text-center text-xs text-lantak/45">*Harga contoh. Silakan sesuaikan di file Pricing.tsx.</p>
      </div>
    </section>
  );
}
