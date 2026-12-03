import type { PortfolioItem } from "../types";
import { pexels } from "../config";

export const portfolio: PortfolioItem[] = [
  {
    id: "minang",
    name: "Pusako Baralek",
    subtitle: "Undangan Adat Minangkabau",
    category: "Adat Minang",
    description:
      "Desain unggulan kami. Rumah Gadang, motif songket Pucuak Rabuang, dan warna marawa (merah, emas, hitam) dirangkai bersama rangkaian prosesi adat: maminang, malam bainai, akad, sampai manjalang mintuo.",
    tags: ["Rumah Gadang", "Songket", "Bahasa Minang", "Prosesi Adat"],
    palette: ["#5A0E10", "#A31621", "#E3B44C", "#17100D"],
    cover: pexels(35366658, 800, 1000),
    featured: true,
  },
  {
    id: "sage",
    name: "Sage & Linen",
    subtitle: "Botanical Garden Romance",
    category: "Rustic Botanical",
    description:
      "Lembut, hangat, dan natural. Dominasi hijau sage, krem linen, dan tipografi serif klasik untuk resepsi taman atau outdoor.",
    tags: ["Botanical", "Soft Green", "Outdoor"],
    palette: ["#DDE5D3", "#8A9A78", "#F6F1E7", "#3F4A35"],
    cover: pexels(32113387, 800, 1000),
  },
  {
    id: "noir",
    name: "Noir Editorial",
    subtitle: "Modern Minimalist Monochrome",
    category: "Modern Minimalis",
    description:
      "Bergaya majalah fashion. Hitam putih tegas, tipografi besar, dan foto hitam putih untuk pasangan yang suka tampil berkelas.",
    tags: ["Monochrome", "Editorial", "Bold Type"],
    palette: ["#0B0B0B", "#F4F4F0", "#8C8C8C", "#D9D9D2"],
    cover: pexels(29237378, 800, 1000),
  },
  {
    id: "celestial",
    name: "Midnight Celestial",
    subtitle: "Starry Night Luxury",
    category: "Dark Luxury",
    description:
      "Langit malam bertabur bintang dengan aksen perak dan lavender. Dramatis, romantis, cocok untuk akad atau resepsi malam hari.",
    tags: ["Starry", "Dark Mode", "Romantic"],
    palette: ["#0E1330", "#2B3270", "#B9B6F2", "#E9E7FF"],
    cover: pexels(27140146, 800, 1000),
  },
  {
    id: "pop",
    name: "Peach Pop",
    subtitle: "Playful Retro Fun",
    category: "Playful Retro",
    description:
      "Ceria dan penuh warna. Stiker, kartu bergaya tulisan tangan, dan palet peach–mint yang pas untuk pasangan muda yang santai.",
    tags: ["Playful", "Pastel", "Stiker"],
    palette: ["#FFD9C7", "#FF8A6B", "#BDEBD6", "#2C2A4A"],
    cover: pexels(752805, 800, 1000),
  },
];
