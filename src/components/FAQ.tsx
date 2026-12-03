import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "../utils/cn";

const faqs = [
  { q: "Berapa lama proses pembuatan undangan?", a: "Rata-rata 3–5 hari kerja setelah data dan foto lengkap kami terima. Untuk kebutuhan mendesak, tersedia layanan kilat 24 jam." },
  { q: "Apakah desain adat Minang bisa disesuaikan dengan nagari/daerah kami?", a: "Bisa. Kami menyesuaikan istilah, urutan prosesi, warna, dan motif sesuai tradisi nagari atau keluarga. Teks bisa Bahasa Minang, Indonesia, atau campuran." },
  { q: "Bagaimana cara menyebarkan undangan ke tamu?", a: "Anda menerima satu tautan utama dan daftar tautan personal per tamu. Kami juga menyiapkan template pesan broadcast untuk WhatsApp." },
  { q: "Bisakah saya mengganti foto atau teks setelah undangan aktif?", a: "Bisa. Paket Premium dan Adat Minang menyediakan revisi minor selama masa aktif undangan." },
  { q: "Apakah ada fitur RSVP dan ucapan?", a: "Ada. Tamu dapat konfirmasi kehadiran dan mengirim ucapan langsung dari undangan, dan Anda dapat memantaunya." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-5">
        <div className="text-center">
          <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.35em] text-marawa">FAQ</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-rendang sm:text-5xl">Pertanyaan yang sering ditanyakan</h2>
        </div>
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={cn("overflow-hidden rounded-2xl border transition", isOpen ? "border-emas bg-gading" : "border-emas/25 bg-white")}>
                <button className="flex w-full items-center justify-between gap-4 p-5 text-left" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                  <span className="font-semibold text-rendang">{f.q}</span>
                  <Plus size={20} className={cn("shrink-0 text-marawa transition-transform", isOpen && "rotate-45")} />
                </button>
                <div className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="overflow-hidden"><p className="px-5 pb-5 text-sm leading-relaxed text-lantak/70">{f.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
