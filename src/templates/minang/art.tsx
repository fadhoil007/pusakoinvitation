import { useId } from "react";

/** Pita songket bermotif "Pucuak Rabuang" (tunas bambu) yang berulang. */
export function SongketBand({
  className = "",
  fg = "#E8C874",
  bg = "#6B1215",
  height = 26,
}: {
  className?: string;
  fg?: string;
  bg?: string;
  height?: number;
}) {
  const id = "sb" + useId().replace(/:/g, "");
  const h = height;
  return (
    <svg className={className} width="100%" height={h} aria-hidden="true">
      <defs>
        <pattern id={id} width="26" height={h} patternUnits="userSpaceOnUse">
          <rect width="26" height={h} fill={bg} />
          <rect y="1.5" width="26" height="1.5" fill={fg} />
          <rect y={h - 3} width="26" height="1.5" fill={fg} />
          <path d={`M1 ${h - 6} L13 6 L25 ${h - 6} Z`} fill={fg} />
          <path d={`M7 ${h - 6} L13 ${h * 0.45} L19 ${h - 6} Z`} fill={bg} />
          <circle cx="13" cy={h - 9.5} r="1.5" fill={fg} />
        </pattern>
      </defs>
      <rect width="100%" height={h} fill={`url(#${id})`} />
    </svg>
  );
}

/** Pola kain songket penuh (belah ketupat berlapis) untuk latar. */
export function SongketPattern({
  className = "",
  fg = "#E8C874",
  opacity = 0.12,
}: {
  className?: string;
  fg?: string;
  opacity?: number;
}) {
  const id = "sp" + useId().replace(/:/g, "");
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true" style={{ opacity }}>
      <defs>
        <pattern id={id} width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M24 2 L46 24 L24 46 L2 24 Z" fill="none" stroke={fg} strokeWidth="1.2" />
          <path d="M24 12 L36 24 L24 36 L12 24 Z" fill="none" stroke={fg} strokeWidth="1.2" />
          <circle cx="24" cy="24" r="2.4" fill={fg} />
          <path d="M0 0 L5 0 L0 5 Z M48 0 L43 0 L48 5 Z M0 48 L5 48 L0 43 Z M48 48 L43 48 L48 43 Z" fill={fg} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Pembatas ornamen: garis – belah ketupat – garis. */
export function OrnamentDivider({ color = "#E3B44C", className = "" }: { color?: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 18" width="200" height="16" aria-hidden="true">
      <line x1="0" y1="9" x2="84" y2="9" stroke={color} strokeWidth="1" />
      <line x1="136" y1="9" x2="220" y2="9" stroke={color} strokeWidth="1" />
      <path d="M110 1 L119 9 L110 17 L101 9 Z" fill={color} />
      <path d="M92 9 L97 4 L102 9 L97 14 Z" fill="none" stroke={color} strokeWidth="1" />
      <path d="M118 9 L123 4 L128 9 L123 14 Z" fill="none" stroke={color} strokeWidth="1" />
    </svg>
  );
}

/** Siluet Rumah Gadang dengan atap gonjong (tanduk kerbau). */
export function RumahGadang({
  roof = "#E3B44C",
  body = "#2A0809",
  line = "#E3B44C",
  className = "",
}: {
  roof?: string;
  body?: string;
  line?: string;
  className?: string;
}) {
  const ridgeY = (x: number) => {
    const t = (x - 10) / 380;
    return 128 + 124 * t * (1 - t);
  };
  // [x, tinggi, geser ujung]
  const horns: Array<[number, number, number]> = [
    [46, 112, -10],
    [122, 82, -2],
    [200, 94, 0],
    [278, 82, 2],
    [354, 112, 10],
  ];
  return (
    <svg viewBox="0 0 400 270" className={className} role="img" aria-label="Rumah Gadang">
      {/* tiang */}
      {[74, 122, 170, 230, 278, 326].map((x) => (
        <rect key={x} x={x} y="236" width="8" height="24" fill={body} stroke={line} strokeWidth="1" />
      ))}
      {/* tangga */}
      <path d="M178 236 L222 236 L232 262 L168 262 Z" fill={body} stroke={line} strokeWidth="1.2" />
      <path d="M174 246 H226 M171 254 H229" stroke={line} strokeWidth="1" />

      {/* badan rumah */}
      <path d="M58 150 H342 L350 238 H50 Z" fill={body} stroke={line} strokeWidth="1.5" />
      {/* ukiran dinding */}
      {Array.from({ length: 13 }).map((_, i) => (
        <path key={i} d={`M${72 + i * 21} 172 V234`} stroke={line} strokeWidth="0.8" opacity="0.45" />
      ))}
      <path d="M52 224 H348" stroke={line} strokeWidth="1.5" />
      {/* motif segitiga di dinding bawah */}
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M${58 + i * 21} 236 L${68 + i * 21} 226 L${78 + i * 21} 236 Z`} fill={line} opacity="0.85" />
      ))}
      {/* jendela */}
      {[92, 134, 244, 286].map((x) => (
        <g key={x}>
          <rect x={x} y="178" width="26" height="36" rx="2" fill="#120405" stroke={line} strokeWidth="1.2" />
          <path d={`M${x + 13} 178 V214 M${x} 196 H${x + 26}`} stroke={line} strokeWidth="0.8" />
        </g>
      ))}
      {/* pintu */}
      <path d="M184 224 V190 Q200 170 216 190 V224 Z" fill="#120405" stroke={line} strokeWidth="1.4" />
      <circle cx="200" cy="198" r="3" fill={line} />

      {/* atap pelana (badan atap melengkung) */}
      <path d="M10 128 Q200 190 390 128 L388 150 Q200 214 12 150 Z" fill={roof} />
      <path d="M14 140 Q200 202 386 140" fill="none" stroke={body} strokeWidth="1.4" opacity="0.55" />
      <path d="M20 146 Q200 208 380 146" fill="none" stroke={body} strokeWidth="0.8" opacity="0.4" />
      {/* gonjong */}
      {horns.map(([x, hgt, off], i) => {
        const yb = ridgeY(x) + 3;
        const hw = 25;
        return (
          <path
            key={i}
            d={`M${x - hw} ${yb} C${x - hw / 2 + off / 2} ${yb - 8} ${x - 5 + off * 0.6} ${yb - hgt * 0.55} ${x + off} ${yb - hgt} C${x + 5 + off * 0.6} ${yb - hgt * 0.55} ${x + hw / 2 + off / 2} ${yb - 8} ${x + hw} ${yb} Z`}
            fill={roof}
          />
        );
      })}
      {/* hiasan ujung gonjong */}
      {horns.map(([x, hgt, off], i) => (
        <circle key={i} cx={x + off} cy={ridgeY(x) + 3 - hgt - 3} r="2.6" fill={roof} />
      ))}
      {/* garis tanah */}
      <path d="M20 260 H380" stroke={line} strokeWidth="1" opacity="0.5" />
    </svg>
  );
}
