# Labbaek Indonesia — VIP Halal Family Tours (`PT. LABBAEK INDONESIA GROUP`)

Website 7 halaman untuk **Labbaek Indonesia** (`لبيك إندونيسيا للسفر والسياحة` — `PT. LABBAEK INDONESIA GROUP`) yang mereplikasi desain, struktur tata letak desktop & mobile, serta animasi GSAP 3 + ScrollTrigger dari template referensi Avenora secara 1:1, lengkap dengan tombol ganti bahasa **Bahasa Indonesia (LTR)** dan **Bahasa Arab (RTL)**.

## Halaman Utama (7 Rute)
1. **Beranda** (`/`) — `index.html`
2. **Daftar Destinasi** (`/destination/`) — `destination/index.html`
3. **Detail Destinasi** (`/destination/santorini-private-escape/` & `?slug=...`) — `destination/santorini-private-escape/index.html`
4. **Daftar Paket** (`/package/`) — `package/index.html`
5. **Detail Paket** (`/package/7-day-bali-wellness-journey/` & `?slug=...`) — `package/7-day-bali-wellness-journey/index.html`
6. **Tentang Kami & Mitra B2B** (`/about/`) — `about/index.html`
7. **Kontak & Formulir Konsultasi WhatsApp** (`/contact/`) — `contact/index.html`

## Fitur Utama
- **Bilingual Switcher (`ID | العربية`)**: Pengalih bahasa instan di navbar dengan dukungan penuh arah tulisan **RTL** (`dir="rtl"`), tipografi Arab (`Cairo` & `IBM Plex Sans Arabic`), dan penyimpanan preferensi di `localStorage`.
- **GSAP 3 + ScrollTrigger (Bundled Lokal)**: Animasi masuk Hero, *SplitText reveal* (per huruf pada ID, per kata pada Arab agar ligatur huruf Arab tetap utuh), *360vh Sticky Destinations* pada desktop, *Curved-Arc Gallery Carousel*, *Sticky Stacking Package Cards* dengan skala progresif, *Rolling Digit Counters*, dan tombol *dual-layer pill* dengan rotasi panah `-45°`.
- **Responsif Penuh Desktop & Mobile**: Laci navigasi `#2739ff`, *horizontal snap carousels* pada mobile, serta aset gambar relatif yang dioptimalkan sehingga dapat berjalan langsung di **GitHub Pages**, server statis, maupun lokal.

## Menjalankan Secara Lokal
```bash
npm start
# atau
node server.js
```
Buka `http://localhost:3000`.
