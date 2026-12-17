// Usage: npm run qr -- https://your-url.example
// Writes qr/el-papis-qr.svg (print-ready, scales to any size) and qr/el-papis-qr.png
import QRCode from "qrcode";
import { mkdir } from "node:fs/promises";

const url = process.argv[2];
if (!url || !/^https?:\/\//.test(url)) {
  console.error("Usage: npm run qr -- https://your-url.example");
  process.exit(1);
}

await mkdir("qr", { recursive: true });

const opts = { errorCorrectionLevel: "H", margin: 4 };
await QRCode.toFile("qr/el-papis-qr.svg", url, { ...opts, type: "svg" });
await QRCode.toFile("qr/el-papis-qr.png", url, { ...opts, type: "png", width: 1200 });

console.log(`QR codes for ${url} written to qr/`);
