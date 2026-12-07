# Struktur Folder Tes (Pertemuan 13)

```text
src/tests/
├── keamanan/              # Tes keamanan dari Pertemuan 12 (npm run test:keamanan)
├── kualitas/
│   └── tes-kualitas-ai.test.js   # Relevansi, struktur, latency, konsistensi, token/API
├── helpers/               # Lingkungan, server uji, stub database
├── unit/
├── api/
├── integrasi/
└── skenario/
```

## Tes kualitas AI

| Tes | Yang diuji | Provider |
|---|---|---|
| relevansi | Produk dan kanal muncul di hasil | mock |
| struktur | Empat bagian wajib muncul | mock |
| latency | Median 5 pemanggilan di bawah 200 ms | mock |
| konsistensi | Tiga pemanggilan dengan prompt sama | mock |
| token/API | Pencatatan `usage` | dilewati, perlu provider nyata |
