import { useState, type ReactNode } from "react";
import { CalendarHeart, Gem, HandHeart, MapPin, Mic2, Users, UtensilsCrossed, Landmark } from "lucide-react";
import { Countdown, CopyButton, Reveal, RsvpForm } from "../shared";
import { OrnamentDivider, RumahGadang, SongketBand, SongketPattern } from "./art";
import { pexels } from "../../config";
import { cn } from "../../utils/cn";

const GOLD = "#E3B44C";
const GOLD_L = "#F1D58F";
const MAROON = "#5A0E10";
const MAROON_D = "#3A080A";
const IVORY = "#F8EEDB";

const photos = {
  groom: pexels(32346176, 600, 760),
  bride: pexels(37821002, 600, 760),
  hero: pexels(35366658, 800, 1000),
  gallery: [
    pexels(37841290, 500, 600),
    pexels(37864205, 500, 600),
    pexels(32346176, 500, 600),
    pexels(37821002, 500, 600),
  ],
};

const events = [
  { icon: HandHeart, title: "Maminang", date: "Minggu, 8 November 2026", time: "10.00 WIB", place: "Kediaman Mempelai Wanita", note: "Kaluarga marapulai datang mamawo siriah dalam carano." },
  { icon: Gem, title: "Malam Bainai", date: "Jumat, 18 Desember 2026", time: "19.30 WIB", place: "Kediaman Mempelai Wanita", note: "Mahiasi kuku anak daro jo daun pacar, tando kasih sayang." },
  { icon: Landmark, title: "Akad Nikah", date: "Sabtu, 19 Desember 2026", time: "09.00 WIB", place: "Masjid Raya Sumatera Barat", note: "Ijab kabul dihadiri kaluarga ninik mamak." },
  { icon: UtensilsCrossed, title: "Baralek Gadang", date: "Sabtu, 19 Desember 2026", time: "11.00 – 16.00 WIB", place: "Balai Adat Nagari Minangkabau", note: "Manjapuik marapulai, basandiang di palaminan." },
  { icon: Users, title: "Manjalang Mintuo", date: "Ahad, 27 Desember 2026", time: "11.00 WIB", place: "Kediaman Mempelai Pria", note: "Anak daro manjalang ka rumah mintuo." },
];

function Heading({ small, title, dark = true }: { small: string; title: string; dark?: boolean }) {
  return (
    <div className="mb-6 text-center">
      <p className="font-cinzel text-[11px] uppercase tracking-[0.35em]" style={{ color: dark ? GOLD : "#A31621" }}>
        {small}
      </p>
      <h2 className="mt-2 font-script text-5xl leading-tight" style={{ color: dark ? GOLD_L : MAROON }}>
        {title}
      </h2>
      <OrnamentDivider color={dark ? GOLD : "#A31621"} className="mx-auto mt-3" />
    </div>
  );
}

function Section({ children, light, className }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <section
      className={cn("relative overflow-hidden px-6 py-14", className)}
      style={{ background: light ? IVORY : MAROON, color: light ? "#3A1512" : IVORY }}
    >
      {!light && <SongketPattern className="pointer-events-none absolute inset-0" opacity={0.07} />}
      <div className="relative">{children}</div>
    </section>
  );
}

function ArchPhoto({ src, label, name, parents }: { src: string; label: string; name: string; parents: string }) {
  return (
    <div className="text-center">
      <div className="mx-auto w-48 rounded-t-full p-1.5" style={{ background: `linear-gradient(${GOLD_L}, ${GOLD})` }}>
        <img src={src} alt={name} className="h-60 w-full rounded-t-full object-cover" loading="lazy" />
      </div>
      <p className="mt-4 font-cinzel text-[10px] uppercase tracking-[0.35em]" style={{ color: "#A31621" }}>
        {label}
      </p>
      <h3 className="mt-1 font-script text-4xl" style={{ color: MAROON }}>
        {name}
      </h3>
      <p className="mt-1 font-display text-[15px] italic leading-snug opacity-80">{parents}</p>
    </div>
  );
}

export default function MinangTemplate() {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <div className="relative flex h-full flex-col items-center justify-between overflow-hidden text-center" style={{ background: MAROON_D, color: IVORY }}>
        <SongketPattern className="pointer-events-none absolute inset-0" opacity={0.1} />
        <div className="absolute inset-x-0 top-0"><SongketBand bg={MAROON_D} height={30} /></div>
        <div className="absolute inset-x-0 bottom-0"><SongketBand bg={MAROON_D} height={30} /></div>
        <div className="absolute inset-y-0 left-0 w-3" style={{ background: `repeating-linear-gradient(${GOLD} 0 6px, transparent 6px 12px)`, opacity: 0.35 }} />
        <div className="absolute inset-y-0 right-0 w-3" style={{ background: `repeating-linear-gradient(${GOLD} 0 6px, transparent 6px 12px)`, opacity: 0.35 }} />

        <div className="relative z-10 mt-16 px-8">
          <p className="font-cinzel text-[11px] uppercase tracking-[0.4em]" style={{ color: GOLD }}>Baralek Gadang</p>
          <p className="mt-1 font-display text-sm italic opacity-80">Undangan Pernikahan Adat Minangkabau</p>
        </div>

        <div className="relative z-10 w-full px-6">
          <RumahGadang className="mx-auto w-full max-w-[290px] drop-shadow-[0_8px_30px_rgba(227,180,76,0.25)]" />
          <h1 className="mt-4 font-script text-6xl leading-none" style={{ color: GOLD_L }}>
            Rizky <span className="text-4xl" style={{ color: GOLD }}>&</span> Annisa
          </h1>
          <p className="mt-3 font-cinzel text-xs tracking-[0.3em]">19 · 12 · 2026</p>
        </div>

        <div className="relative z-10 mb-16 px-8">
          <p className="font-display text-sm italic opacity-80">Kepada Yth. Bapak/Ibu/Saudara/i</p>
          <p className="mt-1 font-cinzel text-base tracking-wide" style={{ color: GOLD_L }}>Tamu Undangan</p>
          <button
            onClick={() => setOpen(true)}
            className="mt-5 rounded-full px-8 py-3 font-cinzel text-xs font-semibold uppercase tracking-[0.25em] transition active:scale-95"
            style={{ background: `linear-gradient(135deg, ${GOLD_L}, ${GOLD})`, color: MAROON_D }}
          >
            Bukak Undangan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="font-display" style={{ background: MAROON }}>
      {/* HERO */}
      <header className="relative flex min-h-[620px] flex-col items-center justify-end overflow-hidden text-center" style={{ color: IVORY }}>
        <img src={photos.hero} alt="Rizky dan Annisa" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${MAROON_D}cc 0%, ${MAROON_D}55 35%, ${MAROON_D}f2 100%)` }} />
        <div className="absolute inset-x-0 top-0"><SongketBand bg={MAROON_D} height={28} /></div>
        <div className="relative px-6 pb-12">
          <p className="font-cinzel text-[11px] uppercase tracking-[0.4em]" style={{ color: GOLD }}>The Wedding of</p>
          <h1 className="mt-3 font-script text-6xl leading-none" style={{ color: GOLD_L }}>Rizky & Annisa</h1>
          <OrnamentDivider className="mx-auto mt-4" />
          <p className="mt-4 font-cinzel text-sm tracking-[0.25em]">SABTU, 19 DESEMBER 2026</p>
          <p className="mt-1 text-sm italic opacity-80">Padang, Sumatera Barat</p>
        </div>
      </header>

      {/* SALAM */}
      <Section light>
        <Reveal className="text-center">
          <p className="font-cinzel text-[11px] uppercase tracking-[0.3em]" style={{ color: "#A31621" }}>Assalamu’alaikum Warahmatullahi Wabarakatuh</p>
          <p className="mx-auto mt-5 max-w-xs text-[17px] italic leading-relaxed">
            “Adat basandi syarak, syarak basandi Kitabullah. Syarak mangato, adat mamakai.”
          </p>
          <OrnamentDivider color="#A31621" className="mx-auto mt-5" />
          <p className="mx-auto mt-5 max-w-xs text-[17px] leading-relaxed">
            Jo rahmat Allah SWT, kami basamo kaluarga bakehendak mangundang Bapak/Ibu/Saudara/i untuak hadir pado acara baralek putra-putri kami, sarato mamintak doa restu supayo kami dapek mambangun rumah tangga nan sakinah, mawaddah, wa rahmah.
          </p>
        </Reveal>
      </Section>

      {/* MEMPELAI */}
      <Section light className="!pt-0">
        <Heading small="Sipangka Baralek" title="Marapulai & Anak Daro" dark={false} />
        <div className="space-y-10">
          <Reveal>
            <ArchPhoto src={photos.groom} label="Marapulai" name="Rizky Pratama" parents="Putra dari Bapak H. Zulkifli Dt. Rajo Mudo & Ibu Hj. Yusniar" />
          </Reveal>
          <Reveal className="text-center">
            <span className="font-script text-6xl" style={{ color: GOLD }}>&</span>
          </Reveal>
          <Reveal>
            <ArchPhoto src={photos.bride} label="Anak Daro" name="Annisa Rahmadani" parents="Putri dari Bapak Ir. Syafrizal & Ibu Hj. Elvi Susanti" />
          </Reveal>
        </div>
      </Section>

      {/* COUNTDOWN */}
      <Section>
        <Heading small="Manunggu Hari" title="Baralek Gadang" />
        <Countdown
          target="2026-12-19T09:00:00+07:00"
          boxClass="rounded-lg border border-[#E3B44C]/40 bg-black/20"
          wrapClass="gap-2"
          numClass="font-cinzel text-2xl text-[#F1D58F]"
          labelClass="font-cinzel text-[9px]"
        />
        <p className="mx-auto mt-6 max-w-xs text-center text-base italic opacity-80">
          Kehadiran jo doa restu Bapak/Ibu/Saudara/i tamasuak kamuliaan bagi kami.
        </p>
      </Section>

      {/* PROSESI */}
      <Section light>
        <Heading small="Rangkaian Adat" title="Prosesi Baralek" dark={false} />
        <div className="relative space-y-5 pl-8">
          <div className="absolute bottom-2 left-[13px] top-2 w-px" style={{ background: `${GOLD}` }} />
          {events.map((e, i) => (
            <Reveal key={e.title} delay={i * 60}>
              <div className="relative">
                <span className="absolute -left-8 top-3 flex h-7 w-7 items-center justify-center rounded-full" style={{ background: MAROON, color: GOLD_L }}>
                  <e.icon size={14} />
                </span>
                <div className="rounded-xl border p-4" style={{ borderColor: `${GOLD}99`, background: "#FFF9EC" }}>
                  <h3 className="font-cinzel text-base font-semibold" style={{ color: MAROON }}>{e.title}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-[14px]"><CalendarHeart size={13} style={{ color: "#A31621" }} />{e.date} · {e.time}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[14px]"><MapPin size={13} style={{ color: "#A31621" }} />{e.place}</p>
                  <p className="mt-2 text-[14px] italic opacity-75">{e.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* LOKASI */}
      <Section>
        <Heading small="Lokasi Baralek" title="Tampek Acara" />
        <div className="rounded-2xl border p-5 text-center" style={{ borderColor: `${GOLD}77`, background: "rgba(0,0,0,0.18)" }}>
          <RumahGadang className="mx-auto w-40 opacity-90" />
          <h3 className="mt-3 font-cinzel text-lg" style={{ color: GOLD_L }}>Balai Adat Nagari Minangkabau</h3>
          <p className="mt-2 text-[15px] leading-relaxed opacity-85">Jl. Jenderal Sudirman No. 12, Kota Padang, Sumatera Barat 25111</p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Padang+Sumatera+Barat"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full px-6 py-2.5 font-cinzel text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ background: `linear-gradient(135deg, ${GOLD_L}, ${GOLD})`, color: MAROON_D }}
          >
            <MapPin size={14} /> Buka Peta
          </a>
        </div>
      </Section>

      {/* PETATAH */}
      <Section light>
        <Reveal className="text-center">
          <Mic2 className="mx-auto" size={22} style={{ color: "#A31621" }} />
          <p className="mx-auto mt-4 max-w-xs text-[19px] italic leading-relaxed" style={{ color: MAROON }}>
            “Dima bumi dipijak, di sinan langik dijunjuang. Dima nagari diihuni, di sinan adat dipakai.”
          </p>
          <p className="mt-3 font-cinzel text-[11px] uppercase tracking-[0.3em]" style={{ color: "#A31621" }}>Petatah-Petitih Minang</p>
        </Reveal>
      </Section>

      {/* GALERI */}
      <Section>
        <Heading small="Galeri" title="Kanangan Kami" />
        <div className="grid grid-cols-2 gap-2.5">
          {photos.gallery.map((src, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className={cn("overflow-hidden rounded-t-[60px] rounded-b-md border-2", i % 2 ? "mt-4" : "")} style={{ borderColor: GOLD }}>
                <img src={src} alt={`Galeri ${i + 1}`} className="h-44 w-full object-cover" loading="lazy" />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* KADO */}
      <Section light>
        <Heading small="Tando Kasih" title="Kado Digital" dark={false} />
        <p className="mx-auto mb-5 max-w-xs text-center text-[15px] italic opacity-80">
          Doa restu Anda adalah hadiah terbaik. Namun bila ingin berbagi kasih, dapat melalui:
        </p>
        <div className="space-y-3">
          {[
            { bank: "Bank Nagari", no: "1234 5678 9012", name: "Rizky Pratama" },
            { bank: "BCA", no: "8765 4321 00", name: "Annisa Rahmadani" },
          ].map((a) => (
            <div key={a.bank} className="flex items-center justify-between rounded-xl border p-4" style={{ borderColor: `${GOLD}aa`, background: "#FFF9EC" }}>
              <div>
                <p className="font-cinzel text-xs font-bold tracking-widest" style={{ color: "#A31621" }}>{a.bank}</p>
                <p className="mt-0.5 font-cinzel text-lg tracking-wider" style={{ color: MAROON }}>{a.no}</p>
                <p className="text-[14px] opacity-75">a.n. {a.name}</p>
              </div>
              <CopyButton value={a.no.replace(/\s/g, "")} className="rounded-full bg-[#5A0E10] px-3 py-2 text-[#F1D58F]" label="Salin" />
            </div>
          ))}
        </div>
      </Section>

      {/* RSVP */}
      <Section>
        <Heading small="Konfirmasi" title="Ucapan & Doa" />
        <RsvpForm
          options={["Insya Allah Hadir", "Maaf, Tidak Dapat Hadir"]}
          submitLabel="Kirim Ucapan"
          thanksText="Tarimo kasih! Ucapan Anda sudah tarkirim."
          initialWishes={[
            { name: "Uda Fikri", text: "Salamaik baralek, sakinah mawaddah wa rahmah. Samoga jadi kaluarga nan barakah!", status: "Hadir" },
            { name: "Keluarga Dt. Mangkuto", text: "Barakallahu lakuma wa baraka alaikuma. Salamaik manempuh hidup baru.", status: "Hadir" },
          ]}
          classes={{
            label: "font-cinzel",
            input: "rounded-lg border bg-black/25 text-[#F8EEDB] placeholder:text-[#F8EEDB]/40 focus:border-[#E3B44C] border-[#E3B44C]/40",
            button: "rounded-full font-cinzel uppercase tracking-[0.2em] text-[#3A080A] bg-gradient-to-br from-[#F1D58F] to-[#E3B44C]",
            wish: "rounded-xl border border-[#E3B44C]/30 bg-black/20",
            wishName: "font-cinzel text-[#F1D58F]",
            wishText: "text-[#F8EEDB]",
            thanks: "text-[#F1D58F]",
          }}
        />
      </Section>

      {/* PENUTUP */}
      <footer className="relative overflow-hidden px-6 pb-10 pt-14 text-center" style={{ background: MAROON_D, color: IVORY }}>
        <SongketPattern className="pointer-events-none absolute inset-0" opacity={0.07} />
        <div className="relative">
          <RumahGadang className="mx-auto w-44" />
          <p className="mx-auto mt-6 max-w-xs text-[16px] italic leading-relaxed opacity-85">
            Tarimo kasih banyak atas kehadiran dan doa restu Bapak/Ibu/Saudara/i. Wassalamu’alaikum Warahmatullahi Wabarakatuh.
          </p>
          <p className="mt-5 font-script text-5xl" style={{ color: GOLD_L }}>Rizky & Annisa</p>
          <p className="mt-6 font-cinzel text-[10px] uppercase tracking-[0.3em] opacity-60">Dibuat dengan cinta oleh Pusako Invitation</p>
        </div>
        <div className="absolute inset-x-0 bottom-0"><SongketBand bg={MAROON_D} height={22} /></div>
      </footer>
    </div>
  );
}
