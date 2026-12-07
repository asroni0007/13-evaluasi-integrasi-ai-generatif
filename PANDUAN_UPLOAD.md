# Panduan Upload ke Repository (Pertemuan 13)

Panduan ini untuk mengunggah paket Pertemuan 13 ke GitHub dengan Git. Jangan unggah lewat tombol **Upload files** di web, karena berkas yang diawali titik (`.gitignore`, `.env.example`) sering tidak ikut.

## 1. Periksa paket

Dari folder paket, jalankan:

```
./cek-upload.sh
```

Script ini hanya memeriksa dan tidak mengubah berkas. Hasil yang benar adalah **SIAP DIUNGGAH**. Jika ada **GAGAL**, perbaiki dulu sesuai pesannya.

## 2. Pastikan repo kosong

Repo yang dipakai: `https://github.com/asroni0007/13-evaluasi-integrasi-ai-generatif`

- Jika repo baru dibuat dan kosong, lanjut ke langkah 3.
- Jika repo sudah berisi upload dari web (ada satu commit), pilih salah satu:
  - **Cara yang disarankan:** buka repo → **Settings → Danger Zone → Delete this repository**, lalu buat ulang repo kosong dengan nama yang sama, tanpa README, .gitignore, atau license.
  - **Cara lain:** tetap pakai repo lama dengan `git pull origin main --allow-unrelated-histories`, lalu push. Cara ini menyimpan commit lama dan menimpa berkas yang sama. Lakukan hanya jika Anda sudah memeriksa isinya.

Script `upload-git.sh` tidak akan memaksa push jika branch `main` sudah berisi commit. Pesan GAGAL berarti pilihan di atas perlu dilakukan dulu.

## 3. Unggah dengan script

Sebelum pertama kali commit, Git perlu nama dan email:

```
git config --global user.name "Nama Anda"
git config --global user.email "email@anda"
```

Lalu jalankan:

```
./upload-git.sh
```

Script akan memeriksa paket, membuat commit, lalu push ke `main`.

## 4. Verifikasi di GitHub

Buka repo dan pastikan:

- `.gitignore` di root terlihat.
- `src/.gitignore` dan `src/.env.example` terlihat.
- Tidak ada `.env`, `node_modules/`, atau `hasil-pengujian.md`.
- `README.md` menampilkan tautan repo dan catatan yang sudah diperbarui.

## 5. Jika harus manual

| Berkas | Lokasi di repo |
|---|---|
| `.gitignore` | Root repo |
| `src/.gitignore` | `src/` |
| `src/.env.example` | `src/` |
| `src/public/generated/.gitkeep` | `src/public/generated/` |
