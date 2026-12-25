#!/usr/bin/env node
// Generates public/icons/screenshot-mobile.png (390x844)
// No external dependencies — uses Node.js built-in zlib only.
const zlib = require('zlib');
const fs = require('fs');
const path = require('path');

const W = 390, H = 844;
const BG  = [15, 15, 30];     // #0f0f1e — app background
const GOLD = [201, 168, 76];  // #c9a84c — maya-gold
const DIM  = [40, 40, 60];    // darker surface cards
const MUT  = [100, 100, 140]; // muted text rows

// Raw scanlines: 1 filter byte + W*3 RGB bytes per row
const raw = Buffer.alloc(H * (1 + W * 3), 0);

function px(x, y, r, g, b) {
  if (x < 0 || x >= W || y < 0 || y >= H) return;
  const off = y * (1 + W * 3) + 1 + x * 3;
  raw[off] = r; raw[off + 1] = g; raw[off + 2] = b;
}

function rect(x0, y0, x1, y1, [r, g, b]) {
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++)
      px(x, y, r, g, b);
}

// Background
rect(0, 0, W, H, BG);

// Status bar area (top 24px) — slightly lighter
rect(0, 0, W, 24, [20, 20, 38]);

// MAYA GLYPHS title band (y 180–230)
rect(60, 180, 330, 230, GOLD);
// Subtitle band (y 240–258)
rect(80, 245, 310, 258, MUT);

// Two glyph squares side by side (y 80–160)
rect(110, 80, 190, 160, [255, 255, 255]); // left white square
rect(200, 80, 280, 160, [255, 255, 255]); // right white square

// 3 feature cards (y 290–530)
const cardColors = [DIM, DIM, DIM];
cardColors.forEach((c, i) => {
  const top = 290 + i * 85;
  rect(20, top, W - 20, top + 70, c);
  rect(28, top + 12, 60, top + 44, MUT); // icon placeholder
  rect(70, top + 16, 220, top + 28, MUT); // title line
  rect(70, top + 34, 300, top + 42, [60, 60, 80]); // subtitle line
});

// Bottom nav bar (y H-64 to H)
rect(0, H - 64, W, H, [10, 10, 22]);
rect(0, H - 65, W, H - 64, [30, 30, 50]); // border line
// 5 nav dots
[39, 117, 195, 273, 351].forEach((cx, i) => {
  const color = i === 0 ? GOLD : MUT;
  rect(cx - 12, H - 48, cx + 12, H - 28, color); // icon
  rect(cx - 14, H - 24, cx + 14, H - 16, [60, 60, 80]); // label
});

// CRC32 helper
function crc32(buf) {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c;
  }
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) crc = t[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8);
  return (~crc) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const tb = Buffer.from(type);
  const cr = Buffer.alloc(4); cr.writeUInt32BE(crc32(Buffer.concat([tb, data])));
  return Buffer.concat([len, tb, data, cr]);
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB

const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', ihdr),
  chunk('IDAT', zlib.deflateSync(raw)),
  chunk('IEND', Buffer.alloc(0)),
]);

const out = path.join(__dirname, '..', 'public', 'icons', 'screenshot-mobile.png');
fs.writeFileSync(out, png);
console.log(`✓ screenshot-mobile.png written (${W}×${H}px, ${png.length} bytes)`);
