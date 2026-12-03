import type { ReactNode } from "react";
import { cn } from "../utils/cn";

/** Bingkai ponsel untuk menampilkan undangan secara live. */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative mx-auto h-[640px] w-[310px] rounded-[2.8rem] border-[9px] border-[#14100e] bg-black shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] ring-1 ring-white/10",
        className
      )}
    >
      <div className="absolute left-1/2 top-2 z-30 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
      <div className="absolute -left-[11px] top-24 h-10 w-[3px] rounded-l bg-[#14100e]" />
      <div className="absolute -right-[11px] top-32 h-16 w-[3px] rounded-r bg-[#14100e]" />
      <div className="no-scrollbar h-full w-full overflow-y-auto overflow-x-hidden rounded-[2.1rem] bg-white">{children}</div>
    </div>
  );
}
