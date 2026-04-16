# 🏆 AltınVitrin - Altın Mücevherat Vitrin & Kur Takip Platformu

> **Proje Beyni** — Bu dosya projenin tüm kararlarını, yapısını, kurallarını ve yol haritasını içerir.
> Claude veya herhangi bir AI asistan bu projeyle çalışırken **önce bu dosyayı okumalıdır.**
>
> 🔮 **21st.dev Magic MCP entegre edilmiştir.** UI bileşenleri için `/ui` komutunu kullanarak
> 21st.dev kütüphanesinden ilham alın ve AI destekli bileşen üretin.

---

## 📌 Proje Özeti

**AltınVitrin**, altın ve mücevherat ürünlerinin **fiyat göstermeden** sergilendiği, anlık altın & döviz kuru takibi yapılabilen modern bir vitrin web sitesidir. Kullanıcılar ürünleri inceleyebilir, anlık piyasa fiyatlarını takip edebilir ve mağaza ile iletişime geçebilir. **E-ticaret/satış işlemi yapılmaz.**

### Temel Konsept
- 🛍️ Ürünler sadece **gösterim** amaçlıdır (fiyat yok, sepet yok, ödeme yok)
- 📊 Anlık altın & döviz kuru paneli
- 🌗 Dark / Light tema desteği
- 📱 Tamamen responsive tasarım
- 🏪 Kuyumcu / mücevherat mağazası kimliğine uygun premium tasarım

---

## 🛠️ Teknoloji Yığını (Tech Stack)

### Frontend Framework
| Teknoloji | Versiyon | Açıklama |
|-----------|----------|----------|
| **Next.js** | 15.x (App Router) | React tabanlı full-stack framework |
| **React** | 19.x | UI bileşen kütüphanesi |
| **TypeScript** | 5.x | Tip güvenliği |

### Styling & UI
| Teknoloji | Açıklama |
|-----------|----------|
| **Tailwind CSS** | v4 — Utility-first CSS framework |
| **shadcn/ui** | Radix UI + Tailwind tabanlı, özelleştirilebilir bileşen sistemi |
| **Radix UI** | Erişilebilir, headless UI primitifleri (shadcn altyapısı) |
| **Framer Motion** | Animasyonlar ve geçişler |
| **Lucide React** | İkon seti |
| **next-themes** | Dark/Light tema yönetimi |

### 🔮 21st.dev Magic (MCP Entegrasyonu)
| Teknoloji | Açıklama |
|-----------|----------|
| **21st.dev Magic** | AI destekli UI bileşen üretici — MCP server olarak entegre |
| **Kullanım** | Claude Code'da `/ui` komutu ile bileşen üret, varyasyonlar arasından seç |
| **İlham Kaynağı** | 21st.dev kütüphanesindeki binlerce topluluk bileşeninden ilham al |

### Veri & API
| Teknoloji | Açıklama |
|-----------|----------|
| **Altın/Kur API** | [CollectAPI](https://collectapi.com/) veya [Truncgil API](https://truncgil.com/api) — Anlık altın & döviz verileri |
| **SWR** veya **React Query** | İstemci tarafı veri çekme, cache ve yenileme |
| **Next.js API Routes** | Backend proxy — API anahtarlarını gizlemek için |

### Diğer
| Teknoloji | Açıklama |
|-----------|----------|
| **next-seo** | SEO meta yönetimi |
| **sharp** | Görüntü optimizasyonu |
| **clsx / cn** | Koşullu class birleştirme (shadcn utils) |

---

## 📁 Proje Yapısı

```
mahmut-proje/
├── claude.md                    # 🧠 Proje beyni (bu dosya)
├── .env.local                   # API anahtarları (git'e eklenmez)
├── .gitignore
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── components.json              # shadcn/ui yapılandırması
│
├── public/
│   ├── fonts/                   # Özel fontlar
│   ├── images/
│   │   ├── logo.svg             # Mağaza logosu
│   │   ├── hero/                # Hero bölümü görselleri
│   │   └── products/            # Ürün görselleri
│   └── favicon.ico
│
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── layout.tsx           # Root layout (tema provider, font, metadata)
│   │   ├── page.tsx             # Ana sayfa
│   │   ├── globals.css          # Global stiller & Tailwind direktifleri
│   │   │
│   │   ├── urunler/             # Ürünler sayfası
│   │   │   ├── page.tsx         # Tüm ürünler listesi
│   │   │   └── [slug]/
│   │   │       └── page.tsx     # Ürün detay sayfası
│   │   │
│   │   ├── hakkimizda/          # Hakkımızda sayfası
│   │   │   └── page.tsx
│   │   │
│   │   ├── iletisim/            # İletişim sayfası
│   │   │   └── page.tsx
│   │   │
│   │   └── api/                 # API Routes (Backend Proxy)
│   │       └── kur/
│   │           └── route.ts     # Altın & döviz kuru API proxy
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx       # Üst menü & navigasyon
│   │   │   ├── Footer.tsx       # Alt bilgi
│   │   │   ├── Navbar.tsx       # Responsive navigasyon
│   │   │   └── ThemeToggle.tsx  # Dark/Light tema değiştirici
│   │   │
│   │   ├── home/
│   │   │   ├── HeroSection.tsx      # Ana sayfa hero alanı
│   │   │   ├── FeaturedProducts.tsx  # Öne çıkan ürünler
│   │   │   ├── WhyUs.tsx            # Neden biz bölümü
│   │   │   └── CTASection.tsx       # Aksyon çağrısı bölümü
│   │   │
│   │   ├── products/
│   │   │   ├── ProductCard.tsx      # Ürün kartı (fiyatsız)
│   │   │   ├── ProductGrid.tsx      # Ürün grid düzeni
│   │   │   ├── ProductDetail.tsx    # Ürün detay görünümü
│   │   │   ├── ProductFilter.tsx    # Kategori filtreleme
│   │   │   └── ProductGallery.tsx   # Ürün görsel galerisi
│   │   │
│   │   ├── kur/
│   │   │   ├── KurPanel.tsx         # Ana kur paneli (ticker bar)
│   │   │   ├── KurCard.tsx          # Tekli kur kartı
│   │   │   ├── KurTicker.tsx        # Kayan kur bandı (marquee)
│   │   │   └── KurDetailModal.tsx   # Kur detay modal
│   │   │
│   │   └── ui/                      # 🔮 shadcn/ui + 21st.dev bileşenleri
│   │       ├── button.tsx           # shadcn Button
│   │       ├── card.tsx             # shadcn Card
│   │       ├── badge.tsx            # shadcn Badge
│   │       ├── dialog.tsx           # shadcn Dialog (Modal)
│   │       ├── skeleton.tsx         # shadcn Skeleton (yükleme iskeleti)
│   │       ├── separator.tsx        # shadcn Separator
│   │       ├── sheet.tsx            # shadcn Sheet (Mobil menü drawer)
│   │       ├── dropdown-menu.tsx    # shadcn Dropdown Menu
│   │       ├── tabs.tsx             # shadcn Tabs (filtre/kategori)
│   │       ├── tooltip.tsx          # shadcn Tooltip
│   │       ├── scroll-area.tsx      # shadcn Scroll Area
│   │       ├── container.tsx        # Özel Container wrapper
│   │       └── scroll-to-top.tsx    # Özel yukarı kaydır butonu
│   │
│   ├── hooks/
│   │   ├── useKurData.ts        # Altın & döviz verisi hook'u
│   │   ├── useTheme.ts          # Tema yönetimi hook'u
│   │   └── useMediaQuery.ts     # Responsive breakpoint hook'u
│   │
│   ├── lib/
│   │   ├── api.ts               # API istemcisi
│   │   ├── utils.ts             # cn() + yardımcı fonksiyonlar (shadcn utils)
│   │   └── constants.ts         # Sabitler (kategoriler, menü vs.)
│   │
│   ├── data/
│   │   └── products.ts          # Statik ürün verileri (JSON/TS)
│   │
│   └── types/
│       ├── product.ts           # Ürün tip tanımları
│       └── kur.ts               # Kur veri tip tanımları
│
└── docs/                        # Ek dokümantasyon (opsiyonel)
    └── API_NOTES.md
```

---

## 🎨 Tasarım Sistemi

### Renk Paleti

#### Light Tema
```
Primary:        #B8860B (Koyu Altın)
Primary Hover:  #DAA520 (Altın Sarısı)
Background:     #FAFAF5 (Krem Beyaz)
Surface:        #FFFFFF
Text Primary:   #1A1A1A
Text Secondary: #6B7280
Border:         #E5E5E0
Accent:         #0F766E (Zümrüt Yeşili — güven rengi)
```

#### Dark Tema
```
Primary:        #F5D060 (Parlak Altın)
Primary Hover:  #FFE08A
Background:     #0A0A0A (Derin Siyah)
Surface:        #1A1A1A
Text Primary:   #F5F5F5
Text Secondary: #9CA3AF
Border:         #2A2A2A
Accent:         #2DD4BF (Turkuaz — güven rengi)
```

### Tipografi
```
Başlık Fontu:   "Playfair Display" (serif — lüks & prestij)
Gövde Fontu:    "Inter" (sans-serif — okunabilirlik)
Mono Fontu:     "JetBrains Mono" (kur rakamları)
```

### Tasarım Prensipleri
- **Lüks & Premium Hissi**: Altın tonları, zarif geçişler, geniş boşluklar
- **Glassmorphism**: Kur panelinde yarı saydam cam efekti
- **Micro-animasyonlar**: Hover efektleri, sayfa geçişleri, kur güncellemelerinde parlama efekti
- **Minimal & Temiz**: Karmaşık layout'lardan kaçın, içerik ön planda
- **21st.dev İlham**: Topluluk bileşenlerinden ilham alarak modern, trend tasarımlar uygula
- **shadcn/ui Temelli**: Tüm temel UI elemanları shadcn/ui ile tutarlı ve erişilebilir

---

## 🔮 21st.dev Magic MCP Entegrasyonu

### Kurulum Bilgisi
21st.dev Magic MCP server, Claude Code ile entegre edilmiştir.

```json
// MCP Yapılandırması (user scope)
{
  "magic": {
    "command": "npx",
    "args": ["-y", "@21st-dev/magic@latest"],
    "env": {
      "API_KEY": "***" // .claude.json içinde saklanır
    }
  }
}
```

### Nasıl Kullanılır?

#### Bileşen Üretme
Claude Code içerisinde doğal dilde bileşen talep edin:

```
/ui altın temalı premium hero section, koyu arka plan, altın gradient vurgular
/ui kayan fiyat ticker bar, gerçek zamanlı veri gösterimi, glassmorphism efekti
/ui sticky navbar, logo + menü + dark mode toggle, mobil hamburger menü
/ui ürün kartı, görsel + başlık + açıklama, hover zoom efekti, fiyat yok
/ui iletişim formu, WhatsApp butonu, modern glassmorphic tasarım
/ui footer, 4 kolon, sosyal medya ikonları, altın aksan renkleri
```

#### 21st.dev Tasarım Kılavuzu
| Bileşen | İlham Anahtar Kelimeleri |
|---------|-------------------------|
| **Hero Section** | Dark gradient, gold accents, parallax, serif headline |
| **Navbar** | Sticky, glassmorphism, responsive, theme toggle |
| **Product Card** | Image hover zoom, no-price, elegant, minimal |
| **Kur Ticker** | Marquee, real-time, green/red indicators, mono font |
| **Footer** | Multi-column, gold dividers, social icons |
| **CTA Section** | Gradient background, bold text, WhatsApp integration |

#### Bileşen Seçim Kriterleri
21st.dev birden fazla varyasyon üretecektir. Seçim yaparken:
1. **Altın temasına uygunluk** — Altın/krem tonlarıyla uyumlu mu?
2. **Dark/Light uyumluluk** — Her iki temada da iyi görünüyor mu?
3. **Animasyon kalitesi** — Framer Motion animasyonları zarif mi?
4. **Responsive** — Mobilde de düzgün çalışıyor mu?
5. **Erişilebilirlik** — Radix UI primitiflerini kullanıyor mu?

### shadcn/ui Yapılandırması

```json
// components.json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/app/globals.css",
    "baseColor": "zinc",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
```

### Gerekli shadcn/ui Bileşenleri
Proje boyunca kullanılacak bileşenler (kurulum sırasıyla):

```bash
# Temel UI bileşenleri
npx shadcn@latest add button card badge skeleton separator

# Navigasyon & Layout
npx shadcn@latest add sheet dropdown-menu tooltip scroll-area

# Form & Etkileşim
npx shadcn@latest add dialog tabs input textarea label

# İleri düzey (ihtiyaç halinde)
npx shadcn@latest add carousel accordion popover
```

---

## 📄 Sayfa Detayları

### 1. Ana Sayfa (`/`)
- **Kur Ticker Bar**: Sayfanın en üstünde kayan altın & döviz fiyatları
- **Hero Section**: Tam genişlikte etkileyici başlık, altın temalı görsel, CTA butonu
- **Öne Çıkan Ürünler**: 4-6 adet seçili ürün kartı (fiyatsız)
- **Neden Biz**: 3-4 adet değer önerisi kartı (ikon + başlık + açıklama)
- **CTA Bölümü**: "Mağazamızı Ziyaret Edin" veya "İletişime Geçin" çağrısı

### 2. Ürünler Sayfası (`/urunler`)
- **Filtre Sidebar**: Kategori bazlı filtreleme (Yüzük, Kolye, Bilezik, Küpe, Set, Özel Tasarım)
- **Ürün Grid**: Responsive grid (1-2-3-4 kolon)
- **Ürün Kartı**: Görsel + ürün adı + kategori + kısa açıklama + "Detay Gör" butonu
- **Fiyat YOK** — Bu kritik bir tasarım kararıdır

### 3. Ürün Detay Sayfası (`/urunler/[slug]`)
- **Görsel Galeri**: Birden fazla ürün görseli (slider/lightbox)
- **Ürün Bilgileri**: Ad, kategori, açıklama, malzeme bilgisi, ağırlık (ayar)
- **"Bilgi Al" Butonu**: WhatsApp veya iletişim formuna yönlendirme
- **Benzer Ürünler**: Alt kısımda ilgili ürünler

### 4. Hakkımızda (`/hakkimizda`)
- Mağaza hikayesi
- Değerlerimiz
- Neden güvenilir olduğumuz

### 5. İletişim (`/iletisim`)
- İletişim formu (ad, telefon, mesaj)
- Mağaza adresi + Google Maps embed
- Telefon, WhatsApp, sosyal medya bağlantıları
- Çalışma saatleri

---

## 📊 Kur Paneli Detayları

### Gösterilecek Veriler
| Veri | Açıklama |
|------|----------|
| Gram Altın | TL bazında güncel fiyat |
| Çeyrek Altın | TL bazında güncel fiyat |
| Yarım Altın | TL bazında güncel fiyat |
| Tam Altın | TL bazında güncel fiyat |
| Cumhuriyet Altını | TL bazında güncel fiyat |
| USD/TRY | Amerikan Doları kuru |
| EUR/TRY | Euro kuru |
| GBP/TRY | İngiliz Sterlini kuru |
| Ons Altın | Uluslararası ons fiyatı (USD) |

### Panel Davranışları
- **Otomatik Yenileme**: Her 60 saniyede bir yenileme (API limitlerine dikkat)
- **Kayan Bant (Ticker)**: Header altında sürekli kayan marquee efekti
- **Renk Kodlaması**: Yükseliş → yeşil, düşüş → kırmızı, sabit → gri
- **Yükleme Durumu**: Skeleton loader ile zarif yükleme
- **Hata Durumu**: Veri çekilemezse kullanıcı bilgilendirmesi
- **Son Güncelleme**: "Son güncelleme: 14:32" şeklinde zaman damgası

---

## 🌗 Tema Sistemi

### Uygulama Detayları
- `next-themes` paketi ile SSR uyumlu tema yönetimi
- Kullanıcı tercihi `localStorage`'da saklanır
- Sistem temasına otomatik uyum (`prefers-color-scheme`)
- Tema geçişi animasyonlu (smooth transition)
- Toggle butonu: Header'da güneş/ay ikonu ile

### CSS Değişkenleri
```css
:root {
  --color-primary: #B8860B;
  --color-bg: #FAFAF5;
  --color-surface: #FFFFFF;
  --color-text: #1A1A1A;
  /* ... */
}

[data-theme="dark"] {
  --color-primary: #F5D060;
  --color-bg: #0A0A0A;
  --color-surface: #1A1A1A;
  --color-text: #F5F5F5;
  /* ... */
}
```

---

## 📦 Ürün Veri Modeli

```typescript
interface Product {
  id: string;
  slug: string;
  name: string;                    // "22 Ayar Burma Bilezik"
  category: ProductCategory;       // "bilezik" | "yuzuk" | "kolye" | ...
  description: string;             // Kısa açıklama
  detailedDescription?: string;    // Detaylı açıklama
  images: string[];                // Görsel URL'leri
  material: string;                // "22 Ayar Altın"
  weight?: string;                 // "15.2 gram"
  karat?: string;                  // "22 Ayar"
  isFeatured: boolean;             // Öne çıkan mı?
  tags?: string[];                 // ["düğün", "özel tasarım"]
  createdAt: string;
}

type ProductCategory =
  | "yuzuk"
  | "kolye"
  | "bilezik"
  | "kupe"
  | "set"
  | "ozel-tasarim"
  | "diger";
```

> ⚠️ **Not**: Ürün modelinde bilinçli olarak `price` alanı **yoktur**. Bu proje fiyat göstermez.

---

## 🔑 API Yapılandırması

### Ortam Değişkenleri (`.env.local`)
```env
# Altın & Döviz API
GOLD_API_KEY=your_api_key_here
GOLD_API_URL=https://api.collectapi.com/economy

# Site Bilgileri
NEXT_PUBLIC_SITE_URL=https://altinvitrin.com
NEXT_PUBLIC_SITE_NAME=AltınVitrin
NEXT_PUBLIC_WHATSAPP=905xxxxxxxxxx
NEXT_PUBLIC_PHONE=02121234567
NEXT_PUBLIC_ADDRESS=İstanbul, Kapalıçarşı
NEXT_PUBLIC_GOOGLE_MAPS_EMBED=https://maps.google.com/...
```

### API Route Proxy Örneği
```typescript
// src/app/api/kur/route.ts
export async function GET() {
  const res = await fetch(process.env.GOLD_API_URL + '/allCurrency', {
    headers: {
      'authorization': `apikey ${process.env.GOLD_API_KEY}`,
      'content-type': 'application/json',
    },
    next: { revalidate: 60 }, // 60 saniye cache
  });
  const data = await res.json();
  return Response.json(data);
}
```

---

## 🚀 Geliştirme Kuralları

### Kod Standartları
1. **TypeScript Strict Mode** — Her zaman tip tanımı kullan
2. **Server Components varsayılan** — `'use client'` sadece gerektiğinde
3. **Bileşen boyutu** — Her bileşen max ~150 satır, fazlaysa böl
4. **Naming Convention**:
   - Bileşenler: `PascalCase` (ProductCard.tsx)
   - Hook'lar: `camelCase` ile `use` prefix (useKurData.ts)
   - Utility'ler: `camelCase` (formatPrice.ts)
   - Sabitler: `UPPER_SNAKE_CASE`
5. **Import sıralaması**: React → Next → 3rd party → Local
6. **Tailwind class sıralaması**: Layout → Spacing → Sizing → Typography → Visual → State

### Git Kuralları
- Commit mesajları Türkçe, açıklayıcı
- Feature branch'leri: `feature/kur-paneli`, `feature/urun-detay`
- Her commit atomik ve tek sorumluluğa sahip

### Performans Kuralları
- Görseller `next/image` ile optimize
- Lazy loading: viewport dışı bileşenler
- API istekleri cache'li ve debounce'lu
- Bundle size takibi

---

## 🤖 Agent Sistemi (Pixel Agents)

> Bu proje **Pixel Agents** uzantısı ile çoklu AI agent desteğine sahiptir.
> Her agent belirli bir sorumluluk alanına sahiptir ve birbirlerinin dosyalarına müdahale etmez.
> Agent'lar, `claude.md` dosyasını okuyarak görevlerini ve sınırlarını anlar.

### Agent Tanımları

#### 🔧 Backend Agent — `"Usta Kuyumcu"`
| Özellik | Değer |
|---------|-------|
| **Rol** | Sunucu tarafı mantık, API entegrasyonları, veri katmanı |
| **Karakter** | Pixel Agents'ta otomatik atanır |
| **Öncelik** | Veri tutarlılığı, API güvenliği, tip güvenliği |

**Sorumluluk Alanları:**
- ✅ API Route'ları (`src/app/api/`) — Kur API proxy, cache mekanizması
- ✅ Veri katmanı (`src/data/`) — Ürün verileri, statik JSON/TS dosyaları
- ✅ Tip tanımları (`src/types/`) — Product, Kur, API response tipleri
- ✅ Yardımcı kütüphaneler (`src/lib/`) — API istemcisi, utility fonksiyonlar, sabitler
- ✅ Hook'lar (`src/hooks/`) — useKurData, veri çekme hook'ları
- ✅ Ortam değişkenleri (`.env.local`) — API anahtarları yapılandırması
- ✅ `next.config.ts` — Sunucu yapılandırması, rewrites, headers
- ✅ `tsconfig.json` — TypeScript yapılandırması

**Görevler (Sıralı):**
1. 📦 Proje iskeletini oluştur (`npx create-next-app@latest`)
2. 🔧 TypeScript + Tailwind + shadcn/ui yapılandırmasını kur
3. 📝 Tip tanımlarını yaz (`Product`, `KurData`, `ApiResponse`)
4. 📊 Statik ürün verilerini oluştur (`src/data/products.ts`)
5. 🔑 API Route proxy'sini yaz (`src/app/api/kur/route.ts`)
6. 🪝 Veri hook'larını yaz (`useKurData.ts`)
7. 🛠️ Utility fonksiyonları yaz (`cn()`, `formatCurrency()`, `slugify()`)
8. 📄 Sabitleri tanımla (`categories`, `navigation`, `contact info`)

**Kurallar:**
- ❌ `src/components/` dizinine **dokunma** (Frontend Agent'ın alanı)
- ❌ `src/app/page.tsx`, `src/app/layout.tsx` dosyalarını **düzenleme** (Frontend Agent)
- ❌ CSS/stil dosyalarını **düzenleme** (Frontend Agent)
- ✅ Sadece `.ts` uzantılı dosyalar üret (`.tsx` yok, JSX yok)
- ✅ Her fonksiyon ve tip için JSDoc yaz
- ✅ Strict TypeScript — `any` kullanma, her yere tip ver
- ✅ API anahtarlarını asla client-side'a açma

---

#### 🎨 Frontend Agent — `"Vitrin Tasarımcısı"`
| Özellik | Değer |
|---------|-------|
| **Rol** | UI bileşenleri, sayfa tasarımları, stil sistemi, animasyonlar |
| **Karakter** | Pixel Agents'ta otomatik atanır |
| **Öncelik** | Görsel mükemmellik, kullanıcı deneyimi, responsive tasarım |

**Sorumluluk Alanları:**
- ✅ Tüm bileşenler (`src/components/`) — Layout, Home, Products, Kur, UI
- ✅ Sayfa dosyaları (`src/app/**/page.tsx`) — Ana sayfa, ürünler, hakkımızda, iletişim
- ✅ Layout dosyaları (`src/app/**/layout.tsx`) — Root layout, nested layout'lar
- ✅ Global stiller (`src/app/globals.css`) — Tailwind direktifleri, CSS değişkenleri
- ✅ shadcn/ui bileşenleri (`src/components/ui/`) — Button, Card, Dialog vs.
- ✅ Tema sistemi — Dark/Light toggle, next-themes entegrasyonu
- ✅ Animasyonlar — Framer Motion geçişleri, micro-animasyonlar
- ✅ Responsive tasarım — Mobile-first yaklaşım
- ✅ `tailwind.config.ts` — Tailwind özelleştirmeleri
- ✅ `components.json` — shadcn/ui yapılandırması
- ✅ `public/` — Görseller, fontlar, favicon

**Görevler (Sıralı):**
1. 🎨 Global CSS ve tasarım tokenlarını oluştur (`globals.css`)
2. 🔤 Font yapılandırması (Playfair Display + Inter + JetBrains Mono)
3. 🌗 Tema sistemi kur (next-themes + ThemeToggle bileşeni)
4. 📐 Layout bileşenlerini yaz (Header, Footer, Navbar)
5. 🏠 Ana sayfa bileşenlerini oluştur (Hero, FeaturedProducts, WhyUs, CTA)
6. 📊 Kur paneli bileşenlerini yaz (KurTicker, KurCard, KurPanel)
7. 🛍️ Ürün bileşenlerini oluştur (ProductCard, ProductGrid, ProductDetail, ProductFilter)
8. 📄 Statik sayfaları yaz (Hakkımızda, İletişim)
9. ✨ Animasyonlar ve geçiş efektlerini ekle
10. 📱 Responsive son kontrol ve düzenlemeler

**Kurallar:**
- ❌ `src/app/api/` dizinine **dokunma** (Backend Agent'ın alanı)
- ❌ `src/data/` dizinine **dokunma** (Backend Agent)
- ❌ `src/types/` dizinine **dokunma** (Backend Agent)
- ❌ `.env.local` dosyasını **düzenleme** (Backend Agent)
- ✅ Hook'ları `src/hooks/` içinden **import et**, düzenleme (Backend Agent yazar)
- ✅ Tipleri `src/types/` içinden **import et**, düzenleme (Backend Agent yazar)
- ✅ `'use client'` sadece gerektiğinde kullan
- ✅ Her bileşen max ~150 satır
- ✅ Tailwind class sıralaması: Layout → Spacing → Sizing → Typography → Visual → State
- ✅ Erişilebilirlik (a11y) standartlarına uy

---

### 🤝 Agent Koordinasyon Protokolü

```
┌─────────────────────────────────────────────────────┐
│                  claude.md (Beyin)                   │
│              Tüm kurallar ve kararlar                │
└─────────────┬───────────────────────┬───────────────┘
              │                       │
     ┌────────▼────────┐    ┌────────▼────────┐
     │  Backend Agent   │    │ Frontend Agent   │
     │  "Usta Kuyumcu"  │    │"Vitrin Tasarımcısı"|
     ├──────────────────┤    ├──────────────────┤
     │ src/app/api/     │    │ src/components/  │
     │ src/data/        │    │ src/app/page.tsx  │
     │ src/types/       │    │ src/app/layout.tsx│
     │ src/lib/         │    │ globals.css      │
     │ src/hooks/       │    │ public/          │
     │ .env.local       │    │ tailwind.config  │
     │ next.config.ts   │    │ components.json  │
     └────────┬─────────┘    └────────┬─────────┘
              │                       │
              └───────┬───────────────┘
                      │
            ┌─────────▼──────────┐
            │   Paylaşılan Alan   │
            │  (Sadece Okuma)     │
            ├────────────────────┤
            │ src/types/ → FE okur│
            │ src/hooks/ → FE okur│
            │ src/lib/  → FE okur│
            └────────────────────┘
```

**Koordinasyon Kuralları:**
1. **Dosya Sahipliği**: Her dosyanın tek bir sahibi vardır. Diğer agent sadece **okur**, düzenlemez.
2. **Interface Sözleşmesi**: Backend Agent tipleri ve hook'ları önce yazar → Frontend Agent bunları import eder.
3. **Çakışma Önleme**: İki agent asla aynı dosyayı aynı anda düzenlemez.
4. **Bağımlılık Sırası**: Backend Agent altyapıyı kurar → Frontend Agent UI'ı inşa eder.
5. **İletişim**: Agent'lar `claude.md` üzerinden dolaylı iletişim kurar (bu dosyayı her ikisi de okur).

### 🚀 Agent Başlatma Sırası

```
1️⃣ Backend Agent başlar
   → Proje iskeleti + TypeScript + Tailwind kurulumu
   → Tip tanımları + Veri katmanı + API Route'lar + Hook'lar
   → "Altyapı hazır" sinyali

2️⃣ Frontend Agent başlar (Backend temel yapıyı kurduktan sonra)
   → Global stiller + Tema sistemi
   → Layout bileşenleri (Header, Footer, Navbar)
   → Sayfa bileşenleri (Hero, Products, Kur Panel)
   → Animasyonlar + Polish

🔄 Paralel çalışma mümkün (farklı dosya alanlarında)
```

---

## 📋 Geliştirme Fazları

### Faz 1: Temel Yapı (İlk Sprint)
- [ ] Proje kurulumu (Next.js + TypeScript + Tailwind)
- [ ] Tasarım sistemi (renkler, fontlar, değişkenler)
- [ ] Layout bileşenleri (Header, Footer, Navbar)
- [ ] Tema sistemi (Dark/Light toggle)
- [ ] Ana sayfa iskelet yapısı

### Faz 2: Ürün Vitrini (İkinci Sprint)
- [ ] Statik ürün verileri
- [ ] Ürün kartı bileşeni
- [ ] Ürünler listesi sayfası
- [ ] Ürün detay sayfası
- [ ] Kategori filtreleme

### Faz 3: Kur Paneli (Üçüncü Sprint)
- [ ] API entegrasyonu (altın & döviz)
- [ ] Kur ticker bar bileşeni
- [ ] Kur paneli sayfası/bölümü
- [ ] Otomatik yenileme mekanizması
- [ ] Yükseliş/düşüş göstergesi

### Faz 4: İçerik & İletişim (Dördüncü Sprint)
- [ ] Hakkımızda sayfası
- [ ] İletişim sayfası + form
- [ ] Google Maps entegrasyonu
- [ ] WhatsApp entegrasyonu
- [ ] SEO optimizasyonu

### Faz 5: Polish & Deploy (Son Sprint)
- [ ] Animasyonlar & geçişler
- [ ] Responsive son kontrol
- [ ] Performans optimizasyonu
- [ ] Accessibility (a11y) kontrolü
- [ ] Deployment (Vercel)

---

## 🔗 Faydalı Kaynaklar

| Kaynak | URL |
|--------|-----|
| **21st.dev** | https://21st.dev — AI destekli bileşen kütüphanesi & ilham kaynağı |
| **21st.dev Magic** | https://21st.dev/magic — MCP bileşen üretici |
| **shadcn/ui** | https://ui.shadcn.com — Temel UI bileşen sistemi |
| Next.js Docs | https://nextjs.org/docs |
| Tailwind CSS | https://tailwindcss.com/docs |
| Framer Motion | https://www.framer.com/motion/ |
| CollectAPI | https://collectapi.com/tr/api/economy |
| next-themes | https://github.com/pacocoursey/next-themes |
| Lucide Icons | https://lucide.dev/icons/ |
| Radix UI | https://www.radix-ui.com/primitives |
| Playfair Display | https://fonts.google.com/specimen/Playfair+Display |

---

## ⚠️ Önemli Notlar

1. **Fiyat gösterilmez** — Bu sitenin en kritik kuralıdır. Hiçbir üründe fiyat bilgisi bulunmaz.
2. **API Key güvenliği** — Kur API anahtarı asla client-side'da açığa çıkmamalıdır (API Route proxy kullan).
3. **Ürün görselleri** — Gerçek ürün fotoğrafları kullanılacak, placeholder olmayacak.
4. **Mobil öncelikli** — Tasarım mobile-first yaklaşımla yapılacak.
5. **Türkçe içerik** — Tüm UI metinleri ve içerikler Türkçe olacak.
6. **Performans** — Lighthouse skoru minimum 90+ hedeflenmeli.

---

> 📅 **Son Güncelleme**: 2026-04-16
> 🧑‍💻 **Oluşturan**: AI Asistan (Claude)
> 📌 **Versiyon**: 1.2
> 🔮 **21st.dev Magic MCP**: Entegre edildi
> 🤖 **Pixel Agents**: Backend + Frontend Agent tanımlı
