// take-screenshots.mjs - mengambil ulang screenshot bukti dari data demo yang bersih (opsional).
//
// Berbeda dengan ui-check.mjs (yang mengubah data saat menguji), skrip ini hanya membuka halaman
// pada database sementara yang baru diisi data demo, sehingga angka pada gambar sama dengan
// data demo awal (4 kapal, 16 perjalanan, 59 transaksi).
//
// Pakai: node tools/take-screenshots.mjs        (CHROME_PATH dan SHOT_DIR opsional)

import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { createApp } from '../server/index.js';
import { seedDemo } from '../server/seed.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHOT_DIR = process.env.SHOT_DIR || path.join(root, 'screenshots');
fs.mkdirSync(SHOT_DIR, { recursive: true });

const dbDir = fs.mkdtempSync(path.join(os.tmpdir(), 'lautflow-shot-'));
const { server, db } = createApp({ dbPath: path.join(dbDir, 'shot.db') });
seedDemo(db);
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  channel: process.env.CHROME_PATH ? undefined : 'chrome',
  args: ['--no-sandbox'],
});

async function shot(page, hash, file, { full = false } = {}) {
  await page.goto(BASE + '/#' + hash);
  await page.waitForTimeout(500);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.screenshot({ path: path.join(SHOT_DIR, file), fullPage: full });
  console.log('Tersimpan:', file);
}

// Desktop: daftar transaksi tanpa filter
const desktop = await (await browser.newContext({ viewport: { width: 1366, height: 900 }, locale: 'id-ID' })).newPage();
await shot(desktop, '/transaksi', '13-daftar-transaksi.png');
// Daftar perjalanan (seluruh halaman, 16 perjalanan data demo awal)
await shot(desktop, '/perjalanan', '09-perjalanan.png', { full: true });

// Ponsel 390 px: hanya area layar (bukan tangkapan seluruh halaman), data demo bersih
const phone = await (await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'id-ID' })).newPage();
await shot(phone, '/', '11-mobile-dashboard.png');
await shot(phone, '/kapal', '11-mobile-kapal.png');
await shot(phone, '/transaksi', '11-mobile-transaksi.png');

// Tablet 768 px
const tablet = await (await browser.newContext({ viewport: { width: 768, height: 1024 }, locale: 'id-ID' })).newPage();
await shot(tablet, '/', '12-tablet-dashboard.png');

await browser.close();
server.close();
