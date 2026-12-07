# Instruksi Tugas: Evaluasi Efektivitas Integrasi AI Generatif (Pertemuan 13, CPMK53)

## Tujuan

Mengevaluasi hasil integrasi layanan AI generatif pada Asisten AI UMKM dengan cara yang terukur, lalu menulis laporan yang dapat diperiksa ulang.

## Yang harus dikerjakan

1. Jalankan aplikasi dengan `AI_PROVIDER=mock` dan pastikan `npm run test:keamanan` serta `node --test tests/kualitas/tes-kualitas-ai.test.js` berjalan.
2. Ukur relevansi dan struktur hasil dengan minimal lima produk berbeda. Isi tabel di template laporan.
3. Ukur latency dengan minimal lima pemanggilan dan catat median.
4. Uji konsistensi dengan tiga pemanggilan untuk prompt yang sama, lalu catat kesamaan bagian wajib.
5. Uji error handling untuk kunci kosong (Gemini dan OpenAI) dan catat pesan yang muncul. Pesan tidak boleh menampilkan nilai kunci.
6. Hanya jika memiliki kunci API nyata dan batas biaya yang disepakati: catat jumlah token per pemanggilan dari `usage`.
7. Isi rubrik analisis kualitas (ketepatan temuan, penyebab, usulan perbaikan; nilai 0, 2, atau 4) sesuai `rubrik-penilaian.md`.

## Berkas yang dikumpulkan

- Laporan sesuai `template-laporan.md`.
- Tautan repositori GitHub Anda.
- Tangkapan layar atau salinan keluaran tes.

## Aturan

- Kunci API hanya di `src/.env`. Jangan pernah di-commit.
- Gunakan kode dari Pertemuan 12 (`src/`) tanpa mengubah logika layanan AI.
