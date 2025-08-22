
# Jogja Classic Book Store

Situs toko buku klasik & estetik (HTML, CSS, JS) siap deploy ke GitHub Pages.

## Fitur
- Slider produk terlaris (maks 5)
- Keranjang belanja (localStorage), tambah/hapus/ubah qty
- Tombol Checkout (demo alert)
- Testimoni pelanggan
- Form Kritik & Saran (tersimpan ke localStorage)
- Alamat toko (Yogyakarta) + tautan Google Maps
- Desain klasik modern dengan warna #858FB4 & #EB7096
- Responsif & aksesibel

## Struktur
```
jogja-classic-book-store/
├─ index.html
├─ assets/
│  ├─ css/style.css
│  ├─ js/app.js
│  └─ img/*.svg
└─ README.md
```

## Deploy ke GitHub Pages
1. Buat repo baru bernama `jogja-classic-book-store`.
2. Upload semua file/folder ke repo.
3. Buka Settings → Pages → Source = `main` (root `/`), simpan.
4. Tunggu beberapa menit; situs Anda akan aktif.

## Kustomisasi
- Edit `products` & `testimonials` di `assets/js/app.js`.
- Ubah warna via variabel CSS di `assets/css/style.css`.
- Ganti SVG di `assets/img/` sesuai kebutuhan Anda.
