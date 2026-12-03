import { AtSign, Globe, Mail, MessageCircle } from "lucide-react";
import { AGENCY, waLink } from "../config";
import { Logo } from "./Navbar";
import { RumahGadang, SongketBand, SongketPattern } from "../templates/minang/art";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-rendang text-gading">
      <SongketPattern className="pointer-events-none absolute inset-0" opacity={0.05} />
      <div className="absolute inset-x-0 top-0"><SongketBand bg="#4a0b0d" height={30} /></div>

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-28 lg:px-8">
        <div className="grid items-center gap-10 rounded-[2rem] border border-emas/30 bg-black/20 p-8 backdrop-blur-sm lg:grid-cols-[1.4fr_1fr] lg:p-12">
          <div>
            <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Siap membuat undangan yang <em className="text-emas-light">tak terlupakan?</em>
            </h2>
            <p className="mt-4 max-w-lg text-gading/70">Konsultasi gratis. Ceritakan rencana pernikahan kalian dan kami bantu pilih desain terbaik.</p>
            <a href={waLink("Halo Pusako Invitation, saya ingin konsultasi undangan pernikahan digital.")} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-emas-light to-emas px-8 py-4 text-sm font-bold text-rendang transition hover:-translate-y-0.5 hover:brightness-110">
              <MessageCircle size={18} /> Chat WhatsApp Sekarang
            </a>
          </div>
          <RumahGadang className="mx-auto w-full max-w-xs opacity-90" />
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gading/60">Agency undangan pernikahan digital dari {AGENCY.city}. Merawat budaya, merayakan cinta.</p>
          </div>
          <div>
            <h4 className="font-cinzel text-xs font-semibold uppercase tracking-[0.3em] text-emas-light">Navigasi</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-gading/70">
              {[["#unggulan", "Desain Adat Minang"], ["#portofolio", "Portofolio"], ["#paket", "Paket Harga"], ["#faq", "FAQ"]].map(([h, l]) => (
                <li key={h}><a href={h} className="transition hover:text-emas-light">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-cinzel text-xs font-semibold uppercase tracking-[0.3em] text-emas-light">Kontak</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-gading/70">
              <li className="flex items-center gap-2"><Globe size={15} className="text-emas" /> {AGENCY.domain}</li>
              <li className="flex items-center gap-2"><AtSign size={15} className="text-emas" /> @{AGENCY.instagram}</li>
              <li className="flex items-center gap-2"><Mail size={15} className="text-emas" /> {AGENCY.email}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-emas/20 pt-6 text-xs text-gading/45 sm:flex-row">
          <p>© {new Date().getFullYear()} {AGENCY.name}. Hak cipta dilindungi.</p>
          <p className="font-display text-sm italic">“Alam takambang jadi guru.”</p>
        </div>
      </div>
    </footer>
  );
}
