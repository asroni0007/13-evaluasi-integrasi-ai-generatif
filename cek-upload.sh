#!/usr/bin/env bash
# Memeriksa paket sebelum diunggah ke Git. Script ini tidak mengubah berkas apa pun.
cd "$(dirname "$0")" || exit 1
gagal=0
cek_ada() { if [ -e "$1" ]; then echo "OK      $1"; else echo "GAGAL   $1 tidak ada"; gagal=1; fi; }
cek_tidak_ada() { if [ -e "$1" ]; then echo "GAGAL   $1 tidak boleh ikut diunggah"; gagal=1; fi; }

cek_ada .gitignore
cek_ada src/.gitignore
cek_ada src/.env.example
cek_ada src/public/generated/.gitkeep
cek_tidak_ada .env
cek_tidak_ada src/.env
cek_tidak_ada node_modules
cek_tidak_ada src/node_modules
cek_tidak_ada hasil-pengujian.md

for nama in env.example gitignore gitkeep; do
  if [ -e "$nama" ]; then echo "GAGAL   berkas tanpa titik di root: $nama (hapus atau ganti nama)"; gagal=1; fi
done

if grep -rIlE "AIza[0-9A-Za-z_-]{20,}|sk-[A-Za-z0-9_-]{20,}" --exclude-dir=node_modules --exclude-dir=.git . >/dev/null 2>&1; then
  echo "GAGAL   pola kunci API ditemukan. Periksa dengan: grep -rnE 'AIza|sk-' --exclude-dir=node_modules ."
  gagal=1
else
  echo "OK      tidak ada pola kunci API"
fi

if [ "$gagal" -eq 0 ]; then echo "SIAP DIUNGGAH"; else echo "PERBAIKI DULU sebelum upload"; exit 1; fi
