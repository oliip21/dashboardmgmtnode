# Dashboard Node HFC & FTTH — Portfolio Demo

Portofolio dashboard untuk mengefisiensikan data node, rack, dan status langganan jaringan. UI dan layout `index.html` dipertahankan dari project asli; nama site, kode, node, rack, dan data telah diganti dengan nilai data dummy. Data yang ditampilkan tidak merepresentasikan data asli.

## Isi

- `index.html` — salinan tampilan asli dashboard dengan backend tiruan berbasis memori dan akun demo otomatis.
- `data/nodes.json` — contoh struktur dataset sintetis.
- `supabase/schema.example.sql` — contoh skema dan kebijakan akses berbasis role; bukan migrasi untuk database produksi.
- `monitoring-collector/collect.example.js` — contoh pola collector SSH satu kali dengan konfigurasi dari environment.
- `monitoring-collector/package.json` — dependensi contoh untuk collector.

## Menjalankan demo


1. Buka `index.html` langsung di browser.
2. Pilih SITE ALPHA–ECHO dan jelajahi tab Node, Posisi Rak, dan Informasi Core OTB.
3. Pencarian, filter, statistik, pagination, dan panel port menggunakan mock backend lokal berisi data fiktif.
4. Demo bersifat read-only; tidak membuat koneksi jaringan atau database dan tidak menyimpan perubahan.

Collector hanya contoh kode dan tidak ditujukan untuk dijalankan terhadap perangkat produksi. Jangan masukkan kredensial nyata ke repository. Untuk menjalankan collector di lingkungan milik sendiri, gunakan akun berhak minimum dan secret manager/environment variables yang tidak di-commit.

## Prinsip keamanan yang ditunjukkan

- Data demo sintetis; tidak menyertakan nama site, host, alamat management, nama pelanggan, atau pemetaan topologi operasional.
- Tidak ada service-role key, password, token, host, maupun fingerprint operasional di repository.
- SQL contoh mengaktifkan RLS dan membatasi perubahan sesuai role. RLS dan grants pada database nyata tetap harus diverifikasi di project Supabase yang benar.
- Collector meminta konfigurasi melalui environment dan memverifikasi fingerprint host SSH.

## Jika ingin menghubungkan backend demo sendiri

1. Buat project Supabase khusus demo dengan data fiktif.
2. Terapkan skema setelah meninjau grants dan policies pada database tersebut.
3. Simpan hanya publishable key pada klien browser; jangan pernah menaruh secret/service-role key di frontend atau repository.
4. Uji akses memakai akun viewer, editor, dan admin secara terpisah.
5. Rotasi semua kredensial yang pernah terpublikasi sebelum digunakan kembali.

## Verifikasi lokal

```sh
node --test tests/dashboard.test.cjs
```

## Lisensi

Belum ditetapkan. Pilih dan tambahkan lisensi sebelum mengizinkan penggunaan ulang oleh pihak lain.
