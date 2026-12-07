// Tes kualitas keluaran AI generatif (Pertemuan 13, CPMK53).
// Memakai provider mock agar hasilnya deterministik dan tidak memakan biaya API.
require('../helpers/lingkungan');
const test = require('node:test');
const assert = require('node:assert/strict');
const { buatPromptKontenProduk, generateKontenProduk } = require('../../services/aiService');

const produk = {
  nama: 'Keripik Pisang Madu',
  kategori: 'Makanan Ringan',
  harga: 15000,
  stok: 20,
  target_pasar: 'mahasiswa',
  deskripsi: 'Keripik pisang renyah dengan madu asli.'
};
const permintaan = { produk, gaya: 'santai', kanal: 'Instagram' };
const BAGIAN_WAJIB = ['Judul:', 'Caption:', 'Hashtag:', 'Ide Visual:'];

// Relevansi: nama produk, kanal, dan gaya harus muncul di prompt dan hasil.
test('relevansi: prompt dan hasil memuat nama produk, kanal, dan gaya', async () => {
  const prompt = buatPromptKontenProduk(permintaan);
  assert.ok(prompt.includes(produk.nama), 'prompt harus memuat nama produk');
  assert.ok(prompt.includes('Instagram'), 'prompt harus memuat kanal');
  assert.ok(prompt.includes('santai'), 'prompt harus memuat gaya');

  const { hasil } = await generateKontenProduk(permintaan);
  assert.ok(hasil.includes(produk.nama), 'hasil harus memuat nama produk');
  assert.ok(hasil.includes('Instagram'), 'hasil harus memuat kanal');
  assert.ok(hasil.includes('santai'), 'hasil harus memuat gaya');
});

// Struktur: keempat bagian yang diminta prompt harus ada di hasil.
test('struktur: hasil memuat Judul, Caption, Hashtag, dan Ide Visual', async () => {
  const { hasil } = await generateKontenProduk(permintaan);
  for (const bagian of BAGIAN_WAJIB) {
    assert.ok(hasil.includes(bagian), `hasil harus memuat "${bagian}"`);
  }
});

// Latency: waktu respons mock diukur dari 5 pemanggilan. Ambang longgar agar tidak rapuh.
test('latency: median 5 pemanggilan mock di bawah 200 ms', async () => {
  const waktu = [];
  for (let i = 0; i < 5; i++) {
    const mulai = process.hrtime.bigint();
    await generateKontenProduk(permintaan);
    waktu.push(Number(process.hrtime.bigint() - mulai) / 1e6);
  }
  waktu.sort((a, b) => a - b);
  const median = waktu[2];
  assert.ok(median < 200, `median ${median.toFixed(2)} ms melebihi 200 ms`);
});

// Konsistensi: prompt sama dan bentuk hasil sama pada beberapa pemanggilan.
test('konsistensi: tiga pemanggilan menghasilkan prompt dan bagian yang sama', async () => {
  const prompts = new Set();
  for (let i = 0; i < 3; i++) {
    const { prompt, hasil } = await generateKontenProduk(permintaan);
    prompts.add(prompt);
    for (const bagian of BAGIAN_WAJIB) {
      assert.ok(hasil.includes(bagian), `pemanggilan ${i + 1} kehilangan "${bagian}"`);
    }
  }
  assert.equal(prompts.size, 1, 'prompt harus identik di setiap pemanggilan');
});

// Token: hanya tersedia dari provider nyata. Mock tidak mengembalikan data pemakaian.
test('token/API: pemakaian token dicatat (hanya provider nyata)', { skip: 'token tidak dikembalikan provider mock; uji ini dijalankan manual dengan provider nyata' }, async () => {
  const { usage } = await generateKontenProduk(permintaan);
  assert.ok(usage && usage.total_tokens > 0);
});
