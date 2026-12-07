# Alur Evaluasi Integrasi AI

```mermaid
flowchart LR
    A[Permintaan produk] --> B[aiController]
    B --> C{AI_PROVIDER}
    C -->|mock| D[hasilMock]
    C -->|gemini| E[panggilGemini]
    C -->|openai| F[panggilOpenAI]
    D --> G[Validasi struktur]
    E --> G
    F --> G
    G --> H[Tes kualitas dan rubrik]
```
