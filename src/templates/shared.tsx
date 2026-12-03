import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "../utils/cn";

/* ---------- Countdown ---------- */
export function useCountdown(target: string) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, new Date(target).getTime() - now);
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

interface CountdownProps {
  target: string;
  labels?: [string, string, string, string];
  wrapClass?: string;
  boxClass?: string;
  numClass?: string;
  labelClass?: string;
}

export function Countdown({
  target,
  labels = ["Hari", "Jam", "Menit", "Detik"],
  wrapClass,
  boxClass,
  numClass,
  labelClass,
}: CountdownProps) {
  const { d, h, m, s } = useCountdown(target);
  const vals = [d, h, m, s];
  return (
    <div className={cn("grid grid-cols-4 gap-2", wrapClass)}>
      {vals.map((v, i) => (
        <div key={i} className={cn("flex flex-col items-center justify-center py-3", boxClass)}>
          <span className={cn("text-2xl font-bold tabular-nums", numClass)}>
            {String(v).padStart(2, "0")}
          </span>
          <span className={cn("mt-0.5 text-[10px] uppercase tracking-widest", labelClass)}>
            {labels[i]}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ---------- Reveal on scroll ---------- */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-all duration-700 ease-out",
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ---------- Copy button (rekening) ---------- */
export function CopyButton({ value, className, label = "Salin" }: { value: string; className?: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(value).catch(() => undefined);
        setDone(true);
        setTimeout(() => setDone(false), 1800);
      }}
      className={cn("inline-flex items-center gap-1.5 text-xs font-semibold transition active:scale-95", className)}
    >
      {done ? <Check size={14} /> : <Copy size={14} />}
      {done ? "Tersalin" : label}
    </button>
  );
}

/* ---------- RSVP + ucapan ---------- */
export interface RsvpClasses {
  label?: string;
  input?: string;
  button?: string;
  wish?: string;
  wishName?: string;
  wishText?: string;
  thanks?: string;
}

interface Wish {
  name: string;
  text: string;
  status: string;
}

export function RsvpForm({
  classes,
  options = ["Hadir", "Tidak Hadir", "Masih Ragu"],
  initialWishes,
  submitLabel = "Kirim Ucapan",
  thanksText = "Terima kasih! Ucapan Anda sudah terkirim.",
}: {
  classes: RsvpClasses;
  options?: string[];
  initialWishes: Wish[];
  submitLabel?: string;
  thanksText?: string;
}) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState(options[0]);
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);
  const [wishes, setWishes] = useState<Wish[]>(initialWishes);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    setWishes([{ name: name.trim(), text: text.trim(), status }, ...wishes]);
    setName("");
    setText("");
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <div>
      <form onSubmit={submit} className="space-y-3 text-left">
        <div>
          <label className={cn("mb-1 block text-[11px] uppercase tracking-wider", classes.label)}>Nama</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama lengkap"
            className={cn("w-full px-3 py-2.5 text-sm outline-none", classes.input)}
          />
        </div>
        <div>
          <label className={cn("mb-1 block text-[11px] uppercase tracking-wider", classes.label)}>Konfirmasi</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={cn("w-full px-3 py-2.5 text-sm outline-none", classes.input)}
          >
            {options.map((o) => (
              <option key={o} value={o} className="text-black">
                {o}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={cn("mb-1 block text-[11px] uppercase tracking-wider", classes.label)}>Ucapan & Doa</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="Tulis ucapan terbaik Anda…"
            className={cn("w-full resize-none px-3 py-2.5 text-sm outline-none", classes.input)}
          />
        </div>
        <button type="submit" className={cn("w-full py-3 text-sm font-semibold transition active:scale-[0.98]", classes.button)}>
          {submitLabel}
        </button>
        {sent && <p className={cn("text-center text-xs", classes.thanks)}>{thanksText}</p>}
      </form>

      <div className="mt-5 max-h-64 space-y-2.5 overflow-y-auto pr-1 text-left thin-scroll">
        {wishes.map((w, i) => (
          <div key={i} className={cn("p-3", classes.wish)}>
            <div className="flex items-center justify-between gap-2">
              <span className={cn("text-sm font-semibold", classes.wishName)}>{w.name}</span>
              <span className={cn("text-[10px] uppercase tracking-wider opacity-70", classes.wishText)}>{w.status}</span>
            </div>
            <p className={cn("mt-1 text-[13px] leading-relaxed", classes.wishText)}>{w.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
