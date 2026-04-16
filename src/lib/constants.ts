export const NAVIGATION = [
  { name: "Ana Sayfa", href: "/" },
  { name: "Ürünler", href: "/urunler" },
  { name: "Hakkımızda", href: "/hakkimizda" },
  { name: "İletişim", href: "/iletisim" },
];

export const CATEGORIES = [
  { id: "bilezik", name: "Bilezik" },
  { id: "kulce-altin", name: "Külçe Altın" },
  { id: "gumus-kulce", name: "Gümüş Külçe" },
];

export const CONTACT_INFO = {
  phone: process.env.NEXT_PUBLIC_PHONE || "0212 123 45 67",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "905000000000",
  address: process.env.NEXT_PUBLIC_ADDRESS || "İstanbul, Kapalıçarşı",
  email: "info@altinvitrin.com",
};
