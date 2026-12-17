---
name: nextjs-creative-frontend
description: Gunakan untuk membuat, memperbaiki, atau meninjau antarmuka Next.js App Router, terutama landing page responsif, copywriting, SEO halaman, aksesibilitas, performa visual, animasi GSAP, dan pengalaman 3D dengan Three.js.
---

# Frontend kreatif dengan Next.js

## Tentukan lingkup

- Ikuti tujuan pengguna, identitas merek, bahasa situs, dan referensi desain. Untuk perbaikan kecil, pertahankan tampilan dan perilaku di luar bagian yang diminta.
- Periksa versi dan dependensi di `package.json`, rute terkait di `src/app`, komponen, gaya global, dan aset di `public`. Baca panduan yang relevan di `node_modules/next/dist/docs/` sebelum menulis kode. Ikuti peringatan deprekasi versi terpasang.
- Pilih bagian panduan di bawah sesuai tugas. Untuk permintaan ulasan, laporkan temuan beserta lokasi, dampak, dan cara memverifikasinya.

## Desain dan konten

- Untuk halaman baru, tentukan audiens, manfaat utama, dan tindakan yang diharapkan. Susun judul, visual, dan tombol utama agar pengunjung memahami penawaran dan langkah berikutnya. Pastikan tujuan tautan sesuai dengan teks tombol.
- Gunakan tipografi, warna, spasi, dan komponen yang konsisten dengan proyek. Rancang mulai dari layar kecil. Periksa pemenggalan judul, posisi subjek foto, dan jangkauan navigasi saat layar melebar.
- Tulis manfaat spesifik dengan bahasa audiens. Gunakan bukti sosial atau FAQ bila mendukung keputusan pengunjung. Jangan mengarang harga, promo, lokasi, testimoni, statistik, atau klaim merek.

## Implementasi dan aksesibilitas

- Ikuti pola TypeScript dan Tailwind CSS proyek. Pertahankan halaman dan layout sebagai Server Components bila memungkinkan. Tempatkan `'use client'` pada komponen terkecil yang membutuhkan state, event handler, atau API browser.
- Gunakan tautan untuk navigasi dan tombol untuk aksi. Sediakan label formulir, pesan kesalahan yang jelas, fokus yang terlihat, kontras memadai, serta akses keyboard dan sentuhan untuk interaksi hover.
- Berikan teks alternatif sesuai fungsi gambar dan gunakan `alt=""` untuk dekorasi. Pertahankan judul, informasi produk, dan aksi penting dalam HTML yang dapat diakses tanpa menunggu animasi atau kanvas.

## Animasi dan 3D

- Gunakan transisi CSS untuk interaksi sederhana. Untuk rangkaian kompleks atau animasi berbasis gulir, pertimbangkan GSAP dan ScrollTrigger. Periksa dependensi sebelum menambah pustaka.
- Utamakan transform dan opacity. Saat `prefers-reduced-motion: reduce` aktif, tampilkan konten dalam keadaan akhir dan hindari parallax atau gulir paksa. Batasi target GSAP ke komponen terkait dan bersihkan timeline, trigger, serta listener saat komponen dilepas.
- Gunakan Three.js atau React Three Fiber bila 3D membantu pengunjung memahami produk atau pengalaman yang diminta. Muat adegan berat sesuai kebutuhan, kompres model dan tekstur, batasi rasio piksel, hentikan render saat tidak diperlukan, dan lepaskan sumber daya GPU saat selesai. Sediakan gambar pengganti jika WebGL gagal.

## SEO dan performa

- Selaraskan judul, deskripsi, hierarki heading, dan tautan internal dengan maksud pencarian. Gunakan Metadata API untuk metadata halaman dan pratinjau sosial. Verifikasi domain publik sebelum menetapkan canonical atau sitemap. Periksa robots dan kebijakan indeks saat mengubah visibilitas situs.
- Gunakan JSON-LD hanya untuk data terverifikasi yang sesuai dengan isi halaman. Validasi hasilnya. Jangan mengarang volume pencarian, peringkat, atau skor performa.
- Gunakan `next/image` dengan dimensi atau ruang yang disediakan dan `sizes` sesuai tata letak. Hindari lazy loading pada gambar utama yang menentukan LCP. Optimalkan font dengan `next/font` bila sesuai. Kurangi JavaScript awal dan tunda pemuatan fitur berat di luar tampilan awal.

## Verifikasi

- Untuk perubahan kode, jalankan `npm run lint` dan periksa build produksi dengan `npm run build` bila relevan. Tinjau pesan CLI sesuai instruksi proyek.
- Uji alur yang berubah pada layar kecil dan besar. Periksa overflow, navigasi keyboard, tombol, formulir, tautan, dan kesalahan konsol sesuai fitur. Untuk animasi, uji mode pengurangan gerak dan navigasi keluar lalu kembali untuk mendeteksi efek ganda.
- Untuk optimasi, bandingkan pengukuran sebelum dan sesudah dalam kondisi setara. Bedakan hasil pengujian lokal dari data pengguna nyata untuk LCP, INP, dan CLS.
- Ringkas perubahan, hasil pemeriksaan, serta kendala atau bagian yang belum diuji.
