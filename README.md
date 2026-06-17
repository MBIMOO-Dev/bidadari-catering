# 🌺 Bidadari Catering — Website

Website catering premium berbasis **Next.js 14** dengan desain elegan bergaya mewah.

---

## 🚀 Cara Menjalankan

```bash
# 1. Install dependencies
npm install

# 2. Jalankan mode development
npm run dev

# 3. Buka di browser
http://localhost:3000

# 4. Build untuk production
npm run build
npm start
```

---

## 🖼️ PANDUAN LENGKAP GANTI GAMBAR

### Struktur Folder Gambar

Letakkan semua gambar di folder `/public/`:

```
public/
└── images/
    ├── hero/
    │   └── hero-main.jpg          ← Foto utama halaman depan
    │
    ├── menu/
    │   ├── nasi-tumpeng.jpg
    │   ├── rendang.jpg
    │   ├── sop-buntut.jpg
    │   ├── ayam-bakar.jpg
    │   ├── gado-gado.jpg
    │   ├── lumpia.jpg
    │   ├── lapis-legit.jpg
    │   └── dawet.jpg
    │
    ├── packages/
    │   ├── silver.jpg
    │   ├── gold.jpg
    │   └── platinum.jpg
    │
    └── gallery/
        ├── wedding-1.jpg
        ├── wedding-2.jpg
        ├── corporate-1.jpg
        ├── private-1.jpg
        ├── decoration-1.jpg
        └── decoration-2.jpg
```

---

### 📌 Cara Ganti Setiap Gambar

#### 1. Gambar Hero (Halaman Utama)
**File:** `src/components/sections/HeroSection.tsx`

Cari baris ini (sekitar baris 42):
```jsx
src="https://images.unsplash.com/photo-1555244162-803834f70033?w=1920&q=80"
```
Ganti dengan:
```jsx
src="/images/hero/hero-main.jpg"
```
**Rekomendasi ukuran:** 1920×1080px, format JPG/WebP

---

#### 2. Gambar Menu
**File:** `src/data/index.ts`

Cari setiap item di array `menuItems` dan ganti field `image`:
```ts
// Sebelum:
image: "/images/menu/nasi-tumpeng.jpg",

// Setelah (sudah diisi path yang benar, tinggal upload fotonya):
// Letakkan file di public/images/menu/nasi-tumpeng.jpg
```
**Rekomendasi ukuran:** 400×300px (landscape 4:3), format JPG

---

#### 3. Gambar Paket
**File:** `src/data/index.ts`

Cari array `packages` dan ganti field `image`:
```ts
image: "/images/packages/silver.jpg",   // Paket Silver
image: "/images/packages/gold.jpg",     // Paket Gold
image: "/images/packages/platinum.jpg", // Paket Platinum
```
**File:** `src/components/sections/PackagesSection.tsx` (sekitar baris 70)

Ganti `src` pada komponen `<Image>`:
```jsx
// Sebelum (placeholder Unsplash):
src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=600&q=80"

// Setelah:
src={pkg.image}
```
**Rekomendasi ukuran:** 600×340px (landscape 16:9), format JPG

---

#### 4. Gambar Galeri
**File:** `src/components/sections/GallerySection.tsx`

Cari array `galleryImages` di bagian atas file dan ganti setiap `src`:
```ts
// Sebelum:
src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80",

// Setelah:
src: "/images/gallery/wedding-1.jpg",
```
**Rekomendasi ukuran:** Variasi (lihat keterangan `span` di array tersebut):
- Item pertama (besar): 800×800px
- Item lain: 400×300px

---

#### 5. Gambar About (Tentang Kami)
**File:** `src/components/sections/AboutSection.tsx`

Ada 3 gambar, cari dan ganti masing-masing `src`:
```jsx
// Gambar 1 (portrait besar, sekitar baris 57):
src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80"
// Ganti: src="/images/about/about-1.jpg"  (ukuran 600×800px)

// Gambar 2 (kotak, sekitar baris 64):
src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80"
// Ganti: src="/images/about/about-2.jpg"  (ukuran 400×400px)

// Gambar 3 (landscape, sekitar baris 71):
src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80"
// Ganti: src="/images/about/about-3.jpg"  (ukuran 400×300px)
```

---

#### 6. Gambar CTA Banner
**File:** `src/components/sections/CtaBanner.tsx`

Cari (sekitar baris 12):
```jsx
src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1920&q=80"
```
Ganti:
```jsx
src="/images/hero/cta-banner.jpg"
```
**Rekomendasi ukuran:** 1920×600px

---

### ✏️ Cara Ganti Teks & Informasi

**File utama:** `src/data/index.ts`

Ganti di bagian `contactInfo`:
```ts
export const contactInfo = {
  phone:     "+62 812-XXXX-XXXX",    // ← nomor telepon Anda
  whatsapp:  "628XXXXXXXXX",         // ← nomor WA tanpa tanda + atau spasi
  email:     "email@anda.com",       // ← email Anda
  address:   "Alamat lengkap Anda",  // ← alamat
  instagram: "@akun.instagram",      // ← akun Instagram
  hours:     "Jam operasional",      // ← jam buka
};
```

Ganti nama dan deskripsi menu di array `menuItems`, paket di `packages`, dan testimoni di `testimonials`.

---

### 🎨 Cara Ganti Warna (Opsional)

Warna utama ada di `tailwind.config.ts` dan `src/app/globals.css`.

Warna emas utama: `#C9A84C` — cari dan ganti jika ingin warna berbeda.

---

### 📦 Tips Format Gambar

| Tipe         | Format  | Ukuran Max |
|--------------|---------|------------|
| Hero         | JPG/WebP | < 500 KB  |
| Menu         | JPG/WebP | < 200 KB  |
| Galeri       | JPG/WebP | < 300 KB  |
| Paket        | JPG/WebP | < 200 KB  |

Gunakan [Squoosh](https://squoosh.app) atau [TinyPNG](https://tinypng.com) untuk kompres gambar sebelum upload.

---

## 📁 Struktur File Lengkap

```
bidadari-catering/
├── public/
│   └── images/           ← Letakkan semua gambar di sini
│       ├── hero/
│       ├── menu/
│       ├── packages/
│       ├── gallery/
│       └── about/
│
├── src/
│   ├── app/
│   │   ├── globals.css   ← Style global & design tokens
│   │   ├── layout.tsx    ← Root layout & metadata SEO
│   │   └── page.tsx      ← Halaman utama (assembly semua section)
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx       ← Banner utama
│   │   │   ├── AboutSection.tsx      ← Tentang kami
│   │   │   ├── MenuSection.tsx       ← Daftar menu (dengan filter)
│   │   │   ├── PackagesSection.tsx   ← Paket Silver/Gold/Platinum
│   │   │   ├── GallerySection.tsx    ← Galeri foto
│   │   │   ├── TestimonialsSection.tsx ← Ulasan pelanggan
│   │   │   ├── ContactSection.tsx    ← Kontak & form
│   │   │   └── CtaBanner.tsx         ← Banner ajakan bertindak
│   │   └── ui/
│   │       └── MarqueeStrip.tsx      ← Ticker berjalan
│   │
│   ├── data/
│   │   └── index.ts      ← ⭐ SEMUA DATA: menu, paket, testimoni, kontak
│   │
│   └── lib/
│       └── utils.ts      ← Helper functions
│
├── tailwind.config.ts    ← Konfigurasi warna & font
├── next.config.ts        ← Konfigurasi Next.js
└── package.json
```

---

## 🌐 Deploy ke Vercel (Gratis)

1. Upload folder ini ke GitHub
2. Buka [vercel.com](https://vercel.com) → Import project
3. Klik **Deploy** — selesai! Domain gratis `.vercel.app`

---

Dibuat dengan ❤ untuk **Bidadari Catering** — Jakarta
