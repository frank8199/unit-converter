// Generates PWA icon PNGs (192x192, 512x512, maskable 512x512)
// Pure JS — zero dependencies. Simple circle-with-arrow design.
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

function crc32(data) {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  let crc = 0xffffffff;
  for (let i = 0; i < data.length; i++) crc = table[(crc ^ data[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, chunkData) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(chunkData.length);
  const typeB = Buffer.from(type, "ascii");
  const crcInput = Buffer.concat([typeB, chunkData]);
  const crcVal = Buffer.alloc(4);
  crcVal.writeUInt32BE(crc32(crcInput));
  return Buffer.concat([len, typeB, chunkData, crcVal]);
}

function makePNG(width, height, drawFn) {
  const raw = Buffer.alloc(width * height * 4);
  drawFn(raw, width, height);

  const lines = [];
  for (let y = 0; y < height; y++) {
    lines.push(Buffer.from([0]));
    lines.push(raw.subarray(y * width * 4, (y + 1) * width * 4));
  }
  const data = Buffer.concat(lines);

  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

  return Buffer.concat([sig, chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(data)), chunk("IEND", Buffer.alloc(0))]);
}

function setPixel(raw, w, x, y, r, g, b, a) {
  const i = (y * w + x) * 4;
  raw[i] = r; raw[i+1] = g; raw[i+2] = b; raw[i+3] = a;
}

function drawIcon(raw, size, outerColor, innerColor) {
  const cx = size / 2, cy = size / 2, outerR = size * 0.38, innerR = size * 0.12;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x - cx, dy = y - cy, d = Math.sqrt(dx * dx + dy * dy);
      if (d < outerR && d > innerR) {
        setPixel(raw, size, x, y, outerColor[0], outerColor[1], outerColor[2], 255);
      } else if (d <= innerR) {
        // bidirectional arrow in center
        const arrY = y - cy;
        const tipTop = arrY < -innerR * 0.1 && arrY > -innerR * 0.9 && Math.abs(dx) < innerR * 0.35;
        const tipMid = Math.abs(arrY) < innerR * 0.25 && Math.abs(dx) < innerR * 0.55;
        const tipBot = arrY > innerR * 0.1 && arrY < innerR * 0.9 && Math.abs(dx) < innerR * 0.35;
        if (tipTop || tipMid || tipBot) {
          setPixel(raw, size, x, y, 10, 10, 10, 255);
        } else {
          setPixel(raw, size, x, y, innerColor[0], innerColor[1], innerColor[2], 255);
        }
      } else {
        setPixel(raw, size, x, y, 10, 10, 10, 255);
      }
    }
  }
}

function drawMaskable(raw, size, outerColor, innerColor) {
  const cx = size / 2, cy = size / 2, outerR = size * 0.3, innerR = size * 0.09;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x - cx, dy = y - cy, d = Math.sqrt(dx * dx + dy * dy);
      if (d < outerR && d > innerR) {
        setPixel(raw, size, x, y, outerColor[0], outerColor[1], outerColor[2], 255);
      } else if (d <= innerR) {
        setPixel(raw, size, x, y, innerColor[0], innerColor[1], innerColor[2], 255);
      } else {
        setPixel(raw, size, x, y, 10, 10, 10, 255);
      }
    }
  }
}

const iconsDir = path.join(__dirname, "..", "public", "icons");
fs.mkdirSync(iconsDir, { recursive: true });

const amber = [245, 158, 11], sky = [14, 165, 233];

fs.writeFileSync(path.join(iconsDir, "icon-192.png"), makePNG(192, 192, (r, w) => drawIcon(r, w, amber, sky)));
fs.writeFileSync(path.join(iconsDir, "icon-512.png"), makePNG(512, 512, (r, w) => drawIcon(r, w, amber, sky)));
fs.writeFileSync(path.join(iconsDir, "icon-512-maskable.png"), makePNG(512, 512, (r, w) => drawMaskable(r, w, amber, sky)));

console.log("Icons generated in public/icons/");
