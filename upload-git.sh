#!/usr/bin/env bash
# Mengunggah paket ke repo GitHub dengan git biasa. Tidak pernah memaksa (force) push.
# Pemakaian: ./upload-git.sh [url-repo]
set -euo pipefail
cd "$(dirname "$0")"
REMOTE="${1:-https://github.com/asroni0007/13-evaluasi-integrasi-ai-generatif.git}"

./cek-upload.sh

if [ ! -d .git ]; then git init -q; fi
git branch -M main

git add -A
if git diff --cached --quiet; then
  echo "Tidak ada perubahan untuk di-commit."
else
  git commit -q -m "Pertemuan 13 CPMK53: evaluasi integrasi AI generatif"
fi

git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE"

if git ls-remote --exit-code --heads origin main >/dev/null 2>&1; then
  echo "GAGAL   branch main di repo sudah berisi commit (misalnya dari upload web)."
  echo "        Script tidak memaksa push. Ikuti bagian 'Repo sudah berisi upload web' di PANDUAN_UPLOAD.md."
  exit 1
fi

git push -u origin main
echo "SELESAI. Buka $REMOTE dan periksa .gitignore dan src/.env.example tampil."
