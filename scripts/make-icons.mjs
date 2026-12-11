// Generates app/icon.png (512) and app/apple-icon.png (180) from the crest.
import sharp from "sharp";

const src = "public/brand/valor-crest.jpg";
await sharp(src).resize(512, 512).png().toFile("app/icon.png");
await sharp(src).resize(180, 180).png().toFile("app/apple-icon.png");
console.log("wrote app/icon.png and app/apple-icon.png");
