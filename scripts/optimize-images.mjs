// Raw masters live outside the repo (../brand, ../frames); this writes web-ready files into public/img.
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const client = path.resolve(root, "../..");
const out = path.resolve(root, "../public/img");

const jobs = [
  // [source (relative to client folder), output name, width, crop?]
  ["brand/hf/front-b.png", "storefront-dusk.webp", 2400],
  ["brand/hf/aerial-b.png", "aerial.webp", 2400],
  ["brand/hf/interior-a.png", "interior.webp", 2000],
  ["brand/hf/icecream.png", "icecream.webp", 1400],
  ["brand/hf/coffee.png", "coffee.webp", 1400],
  ["brand/hf/catering.png", "catering.webp", 2400],
  ["brand/storefront.webp", "storefront-real.webp", 1400],
  ["frames/j-1.2.jpg", "store-jamwall.webp", 1400],
  ["frames/real-4.6.jpg", "store-shelves.webp", 1400],
  ["frames/fz-2.8.jpg", "store-coolers.webp", 1200],
  ["frames/j-1.6.jpg", "store-nutbar.webp", 1200],
  ["frames/real-6.9.jpg", "store-pantry.webp", 1400],
  // product crops from the real store video (left, top, width, height in source px)
  ["frames/real-4.6.jpg", "product-tee.webp", 900, { left: 60, top: 1470, width: 600, height: 440 }],
  ["frames/real-6.9.jpg", "product-candle.webp", 900, { left: 120, top: 760, width: 420, height: 400 }],
];

for (const [src, name, width, crop] of jobs) {
  let img = sharp(path.join(client, src));
  if (crop) img = img.extract(crop);
  await img.resize({ width, withoutEnlargement: true }).webp({ quality: width >= 2400 ? 78 : 80 }).toFile(path.join(out, name));
  console.log("wrote", name);
}

await sharp(path.join(client, "brand/hf/front-b.png"))
  .resize(1200, 630, { fit: "cover" })
  .jpeg({ quality: 82 })
  .toFile(path.join(out, "og.jpg"));
console.log("wrote og.jpg");
