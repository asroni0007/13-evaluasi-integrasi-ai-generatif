# Checklist Evaluasi Integrasi AI (Pertemuan 13)

- [ ] `npm install` sudah dijalankan di `src/`.
- [ ] `src/.env` dibuat dari `src/.env.example`, dan kunci API hanya diisi di sana.
- [ ] `npm run test:keamanan` lulus.
- [ ] `node --test tests/kualitas/tes-kualitas-ai.test.js` lulus (satu tes dilewati untuk token).
- [ ] Relevansi dan struktur diukur untuk minimal lima produk.
- [ ] Latency diukur lima kali dan median dicatat.
- [ ] Konsistensi diuji tiga kali dengan prompt sama.
- [ ] Error kunci kosong dicatat untuk Gemini dan OpenAI, tanpa nilai kunci.
- [ ] Rubrik analisis kualitas diisi dengan nilai 0, 2, atau 4.
- [ ] Tidak ada `.env`, `node_modules/`, atau kunci API di repositori.
- [ ] Tautan repositori dikirim.
