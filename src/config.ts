// ====== Data agency — silakan ubah sesuai kebutuhan ======
export const AGENCY = {
  name: "Pusako Invitation",
  domain: "pusakoinvitation.web.id",
  whatsapp: "6281234567890", // ganti dengan nomor WhatsApp asli (format 62xxx)
  instagram: "pusakoinvitation",
  email: "hello@pusakoinvitation.web.id",
  city: "Sumatera Barat, Indonesia",
};

export function waLink(message: string) {
  return `https://wa.me/${AGENCY.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function pexels(id: number, w = 800, h = 1000, ext = "jpeg") {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;
}
