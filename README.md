# Pertemuan 13 — Evaluasi Efektivitas Integrasi AI Generatif

Paket materi untuk CPMK53 (Pertemuan 13). Berkas ini mengikuti pola paket Pertemuan 11 dan 12.

## Isi paket

| Berkas | Keterangan |
|---|---|
| `Pertemuan13_CPMK53_moodle.html` | Blok modul untuk Moodle, dengan gaya inline seperti template. |
| `README.md` | Ringkasan pertemuan, definisi operasional, rubrik, dan langkah praktikum. |
| `PANDUAN_UPLOAD.md` | Langkah unggah ke GitHub dengan Git, termasuk cara memeriksa paket. |
| `cek-upload.sh` | Memeriksa paket sebelum upload: dotfiles, rahasia, dan berkas tanpa titik. Tidak mengubah apa pun. |
| `upload-git.sh` | Membuat commit dan push ke repo. Tidak memaksa push. |
| `panduan/Panduan_Praktikum_Pertemuan_13.pdf` | Panduan praktikum dalam format PDF. |
| `materi/PPT_Pertemuan_13_TI501_Evaluasi_Integrasi_AI.pptx` | 20 slide: capaian, alur, provider, definisi operasional, cara ukur, token, rubrik, contoh analisis, praktikum, dan checklist. Setiap slide punya catatan pembicara. |
| `tugas/` | Instruksi tugas, rubrik penilaian (0, 2, atau 4), template laporan, dan checklist. |
| `uml/` | Struktur folder tes dan alur evaluasi AI (Mermaid). |
| `demo-opsional/` | Demo DOM dari Pertemuan 12, dipakai oleh tes keamanan. |
| `src/` | Kode Asisten AI UMKM beserta tes keamanan dan kualitas (`src/tests/kualitas/`). |

## Uji dengan MySQL (tes integrasi)

Tes integrasi memerlukan database yang sudah berisi `src/database/schema.sql`. Dari folder `src/`:

```
mysql -u root -p < database/schema.sql
DB_USER=... DB_PASSWORD=... INTEGRASI_DB=1 npm test
```

Hasil yang diharapkan: 121 lulus, 0 gagal, 1 dilewati. Tes yang dilewati adalah tes token, yang memang hanya untuk provider nyata. Tanpa `INTEGRASI_DB=1`, tes integrasi dilewati.

## Capaian pembelajaran

Mahasiswa mampu mengevaluasi efektivitas integrasi AI generatif pada aplikasi web.

## Cakupan

Pengujian keluaran AI, relevansi respons, error handling, latency, penggunaan token/API, konsistensi prompt, dan analisis kualitas hasil.

## Prasyarat

- Kode Asisten AI UMKM dari Pertemuan 12 (`src/`) sudah terpasang dan `npm install` sudah dijalankan.
- Tes kualitas sudah ada di `src/tests/kualitas/`. Tidak perlu disalin lagi.
- Jalankan dari folder `src/`: `node --test tests/kualitas/tes-kualitas-ai.test.js`.
- Hasil yang diharapkan dengan provider mock: 4 lulus, 1 dilewati (uji token).

## Definisi operasional

Setiap istilah di bawah harus bisa diukur. Gunakan definisi ini saat menulis laporan.

| Istilah | Definisi yang dipakai | Cara periksa |
|---|---|---|
| Relevansi | Nama produk, kanal, dan gaya yang dikirim muncul di prompt dan di hasil. | Tes `relevansi` pada berkas kode. |
| Struktur hasil | Hasil memuat empat bagian: Judul, Caption, Hashtag, dan Ide Visual. | Tes `struktur`. |
| Latency | Median dari 5 pemanggilan, diukur dari sebelum sampai sesudah `generateKontenProduk` selesai. Ambang mock: di bawah 200 ms. | Tes `latency`. |
| Konsistensi prompt | Prompt yang sama menghasilkan teks prompt yang identik dan keempat bagian hasil di setiap pemanggilan. | Tes `konsistensi` (mock). Untuk provider nyata, ulangi prompt sama 3 kali secara manual. |
| Token/API | Jumlah token yang dikembalikan provider (`usage`). Mock tidak mengembalikan data ini. | Dicatat manual dengan provider nyata, memakai contoh di bagian "Pencatatan token". |

**Cakupan tes otomatis:** tes `latency` dan `konsistensi` hanya berlaku untuk provider mock. Ambang 200 ms tidak berlaku untuk Gemini atau OpenAI, karena waktu respons mereka bergantung pada jaringan dan layanan eksternal. Untuk provider nyata, catat waktu tanpa ambang lulus atau gagal.

## Pencatatan token (provider nyata)

Contoh ini belum diuji dengan kunci API nyata. Ujilah dengan satu pemanggilan kecil sebelum dipakai di praktikum. Ubah `src/services/aiService.js` hanya di salinan Anda sendiri.

- **OpenAI:** respons `client.chat.completions.create` memiliki field `usage` berisi `prompt_tokens`, `completion_tokens`, dan `total_tokens`. Kembalikan field ini bersama `hasil`.
- **Gemini:** hasil `model.generateContent` memiliki `result.response.usageMetadata` berisi `promptTokenCount`, `candidatesTokenCount`, dan `totalTokenCount`.

Setelah itu, catat setiap pemanggilan di tabel laporan: provider, waktu, jumlah token, dan apakah hasil memuat keempat bagian.

## Rubrik analisis kualitas

Setiap butir dinilai 0, 2, atau 4. Tidak ada nilai antara. Total maksimum 12.

| Butir | 0 | 2 | 4 |
|---|---|---|---|
| Ketepatan temuan | Tidak ada temuan yang didukung data. | Sebagian temuan didukung data. | Setiap temuan didukung hasil tes atau pengukuran. |
| Penyebab | Penyebab tidak dijelaskan. | Penyebab dijelaskan tetapi belum dikaitkan ke kode. | Penyebab dikaitkan ke bagian kode atau prompt tertentu. |
| Usulan perbaikan | Tidak ada usulan. | Usulan ada tetapi belum bisa diuji. | Usulan disertai cara menguji bahwa perbaikan berhasil. |

Nilai komponen analisis = total / 12 × 40. Bobot lengkap ada di `tugas/rubrik-penilaian.md`. Token tidak masuk bobot.

## Rencana praktikum

Praktikum memakai kode `src/services/aiService.js` dan `src/controllers/aiController.js` dari Pertemuan 12.

1. **Keluaran AI dengan provider mock.** Jalankan tes `relevansi` dan `struktur`. Catat hasil lulus atau gagal beserta bagian yang gagal.
2. **Latency.** Jalankan tes `latency`. Catat median dan bandingkan dengan ambang 200 ms.
3. **Konsistensi prompt.** Jalankan tes `konsistensi`. Jelaskan mengapa prompt bisa berbeda jika parameter berubah.
4. **Error handling.** Uji manual. Tes otomatis untuk provider nyata belum disertakan.
   - Prasyarat: jalankan `npm install @google/generative-ai openai` di folder `src/` terlebih dahulu. Kode `panggilGemini` dan `panggilOpenAI` memuat paket sebelum memeriksa kunci, sehingga tanpa paket pesan yang muncul adalah "Cannot find module", bukan pesan kunci.
   - `AI_PROVIDER=gemini` tanpa `GEMINI_API_KEY` (dengan paket sudah terpasang): pesan yang diharapkan adalah "GEMINI_API_KEY belum diisi di file .env." Pesan ini tidak boleh menampilkan nilai kunci apa pun.
   - `AI_PROVIDER=openai` tanpa `OPENAI_API_KEY`: pesan yang diharapkan adalah "OPENAI_API_KEY belum diisi di file .env.", dengan syarat yang sama.
   - Kegagalan database saat membaca produk: respons 500 hanya berisi pesan umum.
   - Catat pesan yang Anda dapat di laporan. Jika berbeda dari yang diharapkan, jelaskan penyebabnya sebagai bagian dari analisis.
5. **Token dan pemakaian API.** Hanya untuk provider nyata. Tambahkan pencatatan `usage` dari respons provider, lalu catat jumlah token per pemanggilan. Mock tidak bisa dipakai untuk langkah ini.
6. **Analisis kualitas.** Tulis temuan, penyebab, dan usulan perbaikan. Nilai dengan rubrik di atas.

## Aturan provider nyata

- Kunci API hanya boleh ada di `src/.env` di komputer masing-masing. Jangan pernah menulis kunci di kode, README, atau berkas yang di-commit.
- Pastikan `.gitignore` memuat `.env`. Tes `kunci-api` di Pertemuan 12 memeriksa ini.
- Batasi jumlah pemanggilan provider nyata saat praktikum. Catat jumlah pemanggilan agar biaya bisa dihitung.
- Tes otomatis selalu memakai `AI_PROVIDER=mock`, sehingga tes tidak memakai kunci atau biaya.

## Catatan

- Angka "4" berasal dari kolom terakhir daftar CPMK dan maknanya perlu dicek di myklass.
- Tautan repositori: https://github.com/asroni0007/13-evaluasi-integrasi-ai-generatif
