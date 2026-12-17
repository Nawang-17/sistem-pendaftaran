# Ruang Diskusi — Website Pendaftaran Seminar

Website seminar sederhana dengan formulir pendaftaran, tiket digital, daftar peserta, dan check-in.

## Menjalankan website

1. Buka folder proyek ini di Visual Studio Code.
2. Jalankan `index.html` menggunakan ekstensi **Live Server** (klik kanan file, lalu pilih **Open with Live Server**).
3. Buka `admin.html` pada alamat Live Server yang sama untuk melihat peserta dan melakukan check-in.

Jalankan melalui server lokal, bukan dengan membuka file HTML langsung, agar penyimpanan browser konsisten di semua halaman.

## Mengatur detail acara

Ubah nilai `title`, `location`, `time`, dan `date` pada `js/config.js`. Tanggal dibuat dengan urutan tahun, bulan berbasis nol (Januari = `0`), dan hari. Ubah juga agenda dan teks lain yang masih spesifik acara pada `index.html`.

## Alur yang tersedia

- `index.html` — halaman informasi dan agenda seminar.
- `pendaftaran.html` — formulir pendaftaran dengan validasi dan pencegahan email duplikat.
- `sukses.html` — konfirmasi pendaftaran dan kode tiket.
- `tiket.html` — tiket digital yang bisa dicetak atau disimpan sebagai PDF.
- `login.html` — login admin dengan akun demo lokal `admin@demo.local` / `AdminDemo2026`; akun lain tetap diverifikasi melalui API.
- `admin.html` — pencarian peserta, check-in berdasarkan kode tiket, dan ekspor CSV.
- Beranda dan panel admin menyediakan pilihan tema terang, gelap, atau mengikuti pengaturan sistem; preferensi disimpan di browser.

## Catatan penyimpanan

Versi ini adalah demo front-end: data disimpan di `localStorage` browser, sehingga hanya tersedia pada browser dan perangkat yang sama. Akun demo diverifikasi di sisi browser dan bukan autentikasi yang aman; kredensialnya terlihat di source code. Jangan gunakan akun demo atau menyimpan data sensitif dengan panel ini untuk acara sungguhan. Gunakan backend dan database serta autentikasi admin yang aman.
