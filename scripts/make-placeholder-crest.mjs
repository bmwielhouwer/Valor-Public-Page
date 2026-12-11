// Writes a clearly-labelled PLACEHOLDER crest. Replace public/brand/valor-crest.jpg
// with the real crest, then run `npm run icons`.
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024">
  <rect width="1024" height="1024" fill="#050505"/>
  <path d="M512 170 L790 260 L790 520 C790 690 660 800 512 860 C364 800 234 690 234 520 L234 260 Z"
        fill="#1D1B17" stroke="#B39461" stroke-width="14"/>
  <text x="512" y="520" text-anchor="middle" font-family="Georgia, serif" font-size="64" fill="#E2E0DA">CREST</text>
  <text x="512" y="590" text-anchor="middle" font-family="Georgia, serif" font-size="40" fill="#A8A59D">placeholder</text>
</svg>`;

await sharp(Buffer.from(svg)).jpeg({ quality: 92 }).toFile("public/brand/valor-crest.jpg");
console.log("wrote public/brand/valor-crest.jpg (placeholder)");
