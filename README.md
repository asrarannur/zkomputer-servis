# Z KOMPUTER — Servis Laptop & Komputer Makassar

Situs resmi **Z KOMPUTER** di [zkomputer.web.id](https://zkomputer.web.id/): beranda layanan, informasi konsultasi servis laptop, panduan sebelum menghubungi, halaman kontak, dan halaman 404.

Desain beranda mengadaptasi pola tata letak [ScrewFast](https://github.com/mearashadowfax/ScrewFast) (MIT) dengan palet terang, navy, dan oranye Z KOMPUTER. Tidak ada harga, jam operasional, ulasan, atau klaim layanan dari template yang dipakai; seluruh informasi bisnis hanya yang sudah terverifikasi.

## Teknologi

- Vite 7 + React 19 + TypeScript + Tailwind CSS 4
- Halaman SEO statis (HTML) untuk `/servis-laptop-makassar/`, `/panduan-servis-laptop/`, dan `/kontak/`
- Cloudflare Pages untuk hosting; GitHub Actions untuk validasi
- Font self-hosted: Manrope, Space Grotesk, IBM Plex Mono (lisensi OFL di `client/public/fonts/`)

## Struktur

```
client/
  index.html                      # shell React beranda + metadata + preload
  servis-laptop-makassar/         # halaman SEO statis
  panduan-servis-laptop/          # halaman SEO statis
  kontak/                         # halaman SEO statis
  public/
    assets/                       # logo, favicon, foto workshop (480/720/1000w), OG image
    fonts/                        # woff2 + lisensi OFL
    404.html                      # halaman 404 statis
    _headers, _redirects          # aturan Cloudflare Pages
    robots.txt, sitemap.xml
  src/
    pages/Home.tsx                # beranda
    index.css                     # sistem desain + @font-face
    lib/pageMetadata.ts
scripts/verify-seo.mjs            # verifikasi metadata, JSON-LD, aset, font, sitemap, 404
server/index.ts                   # server statis produksi
```

## Perintah

```bash
pnpm install
pnpm dev            # server pengembangan
pnpm check          # TypeScript
pnpm verify:seo     # validasi SEO, aset, font, redirect, 404
pnpm build          # build produksi ke dist/public
pnpm preview        # pratinjau hasil build
```

## SEO & Aksesibilitas

- URL kanonis bertrailing-slash, `canonical`, Open Graph/Twitter, dan `og:image` (`og-workshop-v3.jpg`) konsisten di semua halaman.
- JSON-LD: `LocalBusiness` (beranda), `Service` + `BreadcrumbList` + `FAQPage` (servis), `BreadcrumbList` (panduan), `ContactPage` (kontak).
- Gambar memakai `srcset`/`sizes` (480w/720w/1000w) dan `loading="lazy"` untuk galeri; hero di-preload.
- Skip-link “Lewati ke konten utama”, fokus keyboard terlihat, menu mobile mendukung tombol Escape, dan `prefers-reduced-motion` dihormati.
- `scripts/verify-seo.mjs` dijalankan di CI untuk mencegah regresi metadata, aset, font, dan redirect.

## Sumber Aset

- Foto workshop berasal dari unggahan pemilik pada profil Google Maps Z KOMPUTER, dioptimasi ke WebP.
- Font dari Google Fonts, dilisensikan di bawah SIL Open Font License (file `OFL-*.txt` disertakan).
- Pola tata letak beranda terinspirasi ScrewFast (MIT).

## Konten

Sebelum menambahkan jam operasional, daftar layanan, harga, garansi, atau ulasan, pastikan informasinya sudah dikonfirmasi pemilik. Jangan menyalin data contoh dari template mana pun.

## Deploy

Push ke `main` menjalankan workflow **Validate website** (type-check, verifikasi SEO, build) dan memperbarui situs Cloudflare Pages.
