# Koye Parcel Medan (React)

Proyek React + Vite dengan React Router. Setiap halaman berada di file terpisah di `src/pages`.

## Menjalankan

```bash
npm install
npm run dev     # development di http://localhost:5173
npm run build   # build produksi ke folder dist
npm run preview # cek hasil build
```

## Struktur

- `src/pages/` : satu file per halaman (Beranda, Login, Register, Katalog, DetailProduk, Keranjang, Checkout, Pembayaran, LacakPesanan)
- `src/components/` : komponen bersama (Topbar, Header, Footer, ProductCard, StepBar, Toast, dll.)
- `src/context/StoreContext.jsx` : state global (keranjang, favorit, pesanan, akun), disimpan di localStorage
- `src/data/` : data produk, konstanta, dan ikon
- `src/styles/global.css` : seluruh styling
- `public/images/` : foto produk (WebP)

## Catatan

- Nomor WhatsApp ada di `src/data/products.js` (`WA`). Ganti dengan nomor asli.
- Login, register, dan pembayaran masih simulasi (belum terhubung ke server atau payment gateway).
- Simulasi pembayaran (`Pembayaran.jsx`) menunggu 5 detik lalu membuat pesanan. Tombol "Batalkan pembayaran" kembali ke keranjang tanpa mengubah isinya.
- Status pengiriman (`LacakPesanan.jsx`) naik satu tahap setiap 3 detik sampai "Pesanan tiba".
- `vercel.json` memastikan rute seperti `/katalog` tetap berfungsi saat deploy ke Vercel.
