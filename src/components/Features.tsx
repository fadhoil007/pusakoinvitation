import { BellRing, CalendarClock, Gift, Link2, MapPinned, MessagesSquare, Smartphone, Zap } from "lucide-react";

const features = [
  { icon: Zap, t: "Pengerjaan Cepat", d: "Undangan siap dalam 3–5 hari kerja, revisi kilat via WhatsApp." },
  { icon: Smartphone, t: "Mobile First", d: "Dioptimalkan untuk layar HP: ringan, mulus, dan elegan." },
  { icon: Link2, t: "Link Personal Tamu", d: "Nama tamu otomatis muncul di cover: “Kepada Yth. …”." },
  { icon: MessagesSquare, t: "RSVP & Ucapan", d: "Tamu konfirmasi kehadiran dan kirim doa langsung di undangan." },
  { icon: CalendarClock, t: "Hitung Mundur", d: "Countdown menuju hari H plus tombol simpan ke kalender." },
  { icon: MapPinned, t: "Peta Lokasi", d: "Integrasi Google Maps agar tamu tidak tersesat." },
  { icon: Gift, t: "Amplop Digital", d: "Nomor rekening & e-wallet dengan tombol salin sekali klik." },
  { icon: BellRing, t: "Domain Rapi", d: "Link pendek dan mudah diingat, siap dibagikan ke grup keluarga." },
];

const steps = [
  { n: "01", t: "Konsultasi", d: "Ceritakan konsep, adat, dan jadwal acara kalian lewat WhatsApp." },
  { n: "02", t: "Pilih & Kustom Desain", d: "Pilih dari 5 desain, kami sesuaikan warna, foto, dan kalimat." },
  { n: "03", t: "Preview & Revisi", d: "Cek tautan preview, minta revisi sampai benar-benar pas." },
  { n: "04", t: "Publish & Sebar", d: "Undangan aktif, kami bantu format pesan broadcast untuk tamu." },
];

export function Features() {
  return (
    <section id="keunggulan" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.35em] text-marawa">Keunggulan</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-rendang sm:text-5xl">Semua yang dibutuhkan undangan modern</h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.t} className="group rounded-3xl border border-emas/25 bg-gading/60 p-6 transition hover:-translate-y-1 hover:border-emas hover:bg-gading hover:shadow-xl hover:shadow-emas/10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rendang text-emas-light transition group-hover:bg-marawa"><f.icon size={22} /></span>
              <h3 className="mt-5 text-lg font-bold text-rendang">{f.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-lantak/65">{f.d}</p>
            </div>
          ))}
        </div>

        {/* Proses */}
        <div className="mt-24 rounded-[2rem] bg-gading p-8 ring-1 ring-emas/30 lg:p-12">
          <div className="max-w-xl">
            <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.35em] text-marawa">Cara Kerja</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-rendang">Empat langkah, undangan jadi</h2>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.n} className="relative">
                {i < steps.length - 1 && <div className="absolute left-14 right-[-1rem] top-6 hidden border-t border-dashed border-emas md:block" />}
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emas-light to-emas font-cinzel text-sm font-bold text-rendang">{s.n}</span>
                <h3 className="mt-4 text-lg font-bold text-rendang">{s.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-lantak/65">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
