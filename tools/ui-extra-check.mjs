// ui-extra-check.mjs - pemeriksaan antarmuka tambahan (opsional) untuk skenario yang belum
// dicakup tools/ui-check.mjs: ubah transaksi/perjalanan, hapus perjalanan, batal hapus,
// hapus kapal dari halaman detail, reset data demo lewat tombol, dan teks berisi HTML.
//
// Prasyarat sama dengan ui-check.mjs: Playwright dan Google Chrome terpasang.
// Pakai: node tools/ui-extra-check.mjs      (CHROME_PATH bila perlu)
// Memakai database sementara, bukan database Anda.

import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { createApp } from '../server/index.js';
import { seedDemo } from '../server/seed.js';

const dbDir = fs.mkdtempSync(path.join(os.tmpdir(), 'lautflow-extra-'));
const { server, db } = createApp({ dbPath: path.join(dbDir, 'extra.db') });
seedDemo(db);
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;

const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok });
  console.log(`${ok ? 'LULUS ' : 'GAGAL '} ${name}${detail ? ' - ' + detail : ''}`);
};
const getJson = async (p) => (await fetch(BASE + p)).json();

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  channel: process.env.CHROME_PATH ? undefined : 'chrome',
  args: ['--no-sandbox'],
});
const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 }, locale: 'id-ID' });
const page = await ctx.newPage();
await page.addInitScript(() => {
  window.__inflight = 0;
  const orig = window.fetch.bind(window);
  window.fetch = (...a) => {
    window.__inflight++;
    return orig(...a).finally(() => window.__inflight--);
  };
  window.__dialogs = 0;
  window.alert = () => { window.__dialogs++; };
});
const settle = async () => {
  await page.waitForTimeout(80);
  await page.waitForFunction(() => window.__inflight === 0, null, { timeout: 8000 });
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
};
const consoleErrors = [];
// Status 404 sengaja dipicu uji E-07 (membuka kapal yang tidak ada), jadi tidak dihitung sebagai galat.
page.on('console', (m) => m.type() === 'error' && !/status of 404/.test(m.text()) && consoleErrors.push(m.text()));
page.on('pageerror', (e) => consoleErrors.push(String(e)));

const go = async (hash) => { await page.goto(BASE + '/#' + hash); await settle(); };
const confirmYes = async () => { await page.click('dialog [data-v="1"]'); await settle(); };

try {
  // E-01 ubah transaksi lewat form: nominal berubah dan total ikut berubah
  await go('/transaksi');
  const before = (await getJson('/api/transactions')).totals;
  const first = (await getJson('/api/transactions')).items.find((x) => x.type === 'Pengeluaran');
  await page.click(`[data-act="edit-tx"][data-id="${first.id}"]`);
  await page.fill('#f-amount', String(first.amount + 1000000));
  await page.click('dialog button[type="submit"]');
  await settle();
  const after = (await getJson('/api/transactions')).totals;
  check('E-01 Ubah transaksi: pengeluaran bertambah tepat Rp 1.000.000', after.expense - before.expense === 1000000,
    `selisih=${after.expense - before.expense}`);

  // E-02 ubah status perjalanan lewat form
  await go('/perjalanan');
  const trip = (await getJson('/api/trips')).find((t) => t.status === 'Direncanakan');
  await page.click(`[data-act="edit-trip"][data-id="${trip.id}"]`);
  await page.selectOption('#f-status', 'Berlangsung');
  await page.click('dialog button[type="submit"]');
  await settle();
  const trip2 = await getJson('/api/trips/' + trip.id);
  check('E-02 Ubah perjalanan: status menjadi Berlangsung', trip2.status === 'Berlangsung', `status=${trip2.status}`);

  // E-03 batal pada dialog hapus tidak menghapus apa pun
  const nTripBefore = (await getJson('/api/trips')).length;
  await page.click(`[data-act="del-trip"][data-id="${trip.id}"]`);
  await page.click('dialog [data-v="0"]');
  await settle();
  check('E-03 Batal hapus perjalanan: data tetap ada', (await getJson('/api/trips')).length === nTripBefore);

  // E-04 hapus perjalanan yang punya transaksi: transaksi tetap ada
  const withTx = (await getJson('/api/transactions')).items.find((x) => x.trip_id);
  const txTotalBefore = (await getJson('/api/transactions')).items.length;
  await go('/perjalanan');
  await page.click(`[data-act="del-trip"][data-id="${withTx.trip_id}"]`);
  await confirmYes();
  const txAfter = await getJson('/api/transactions');
  const stillThere = txAfter.items.find((x) => x.id === withTx.id);
  check('E-04 Hapus perjalanan: perjalanan hilang, transaksinya tetap ada tanpa tautan',
    (await getJson('/api/trips')).length === nTripBefore - 1 && txAfter.items.length === txTotalBefore && stillThere && stillThere.trip_id === null);

  // E-05 teks berisi HTML tampil sebagai teks (tidak dieksekusi)
  const evil = '<img src=x onerror=alert(1)>';
  await fetch(BASE + '/api/ships', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: evil, code: 'XS-1', type: 'Lainnya', capacity: 5, status: 'Aktif', notes: evil }),
  });
  await go('/kapal');
  const injected = await page.evaluate(() => document.querySelectorAll('#view img').length);
  const visible = await page.evaluate((t) => document.querySelector('#view').innerText.includes(t), evil);
  const dialogs = await page.evaluate(() => window.__dialogs);
  check('E-05 Nama kapal berisi HTML ditampilkan sebagai teks biasa', injected === 0 && visible && dialogs === 0,
    `elemen img=${injected}, teks terlihat=${visible}, alert=${dialogs}`);

  // E-06 hapus kapal dari halaman detail: kembali ke daftar kapal, kapal hilang
  const xs = (await getJson('/api/ships')).find((s) => s.code === 'XS-1');
  await go('/kapal/' + xs.id);
  await page.click('[data-act="del-ship"]');
  await confirmYes();
  await page.waitForFunction(() => location.hash === '#/kapal');
  await settle();
  check('E-06 Hapus kapal dari halaman detail: kembali ke daftar dan kapal hilang',
    !(await getJson('/api/ships')).some((s) => s.code === 'XS-1'));

  // E-07 buka detail kapal yang tidak ada
  await go('/kapal/99999');
  const msg = await page.innerText('#view');
  check('E-07 Detail kapal yang tidak ada menampilkan pesan, bukan layar kosong', /tidak ditemukan/i.test(msg));

  // E-08 alamat tidak dikenal
  await go('/tidak-ada');
  check('E-08 Alamat tidak dikenal menampilkan halaman tidak ditemukan', /tidak ditemukan/i.test(await page.innerText('#view')));

  // E-09 reset data demo lewat tombol di sidebar
  await go('/');
  await page.click('#reset-demo');
  await confirmYes();
  const s = await getJson('/api/summary');
  const nTx = (await getJson('/api/transactions')).items.length;
  check('E-09 Muat ulang data demo lewat tombol: 4 kapal, 16 perjalanan, 59 transaksi',
    s.ship_count === 4 && s.trip_count === 16 && nTx === 59, `${s.ship_count}/${s.trip_count}/${nTx}`);

  // E-10 tutup dialog dengan tombol Esc
  await go('/kapal');
  await page.click('[data-act="add-ship"]');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(150);
  check('E-10 Tombol Esc menutup form', (await page.locator('dialog[open]').count()) === 0);

  check('E-11 Tidak ada galat konsol selama pengujian tambahan', consoleErrors.length === 0, consoleErrors.join(' | ').slice(0, 200));
} catch (err) {
  check('Skrip pengujian berjalan sampai selesai', false, String(err.message).split('\n')[0]);
}

await browser.close();
server.close();
const pass = results.filter((r) => r.ok).length;
console.log(`\nRingkasan: ${pass} lulus, ${results.length - pass} gagal dari ${results.length} pemeriksaan.`);
process.exit(pass === results.length ? 0 : 1);
