import sharp from "sharp";
import fs from "fs";
import path from "path";

const dirs = [
  { input: "./assets", output: "./public/assets" },
  { input: "./assets/profiles", output: "./public/assets/profiles" },
];

for (const { input, output } of dirs) {
  if (!fs.existsSync(input)) {
    console.warn(`⚠️  Input folder not found, skipping: ${input}`);
    continue;
  }
  if (!fs.existsSync(output)) {
    fs.mkdirSync(output, { recursive: true });
  }

  fs.readdirSync(input).forEach(file => {
    const inputPath = path.join(input, file);
    if (!fs.statSync(inputPath).isFile()) return;

    // match jpg/jpeg/png, case-insensitive
    if (!file.match(/\.(jpg|jpeg|png)$/i)) return;

    const outputPath = path.join(
      output,
      file.replace(/\.(jpg|jpeg|png)$/i, ".webp")
    );

    sharp(inputPath)
      .resize({ width: 1600 })
      .webp({ quality: 70 })
      .toFile(outputPath)
      .then(() => console.log(`✅ ${file} → ${path.basename(outputPath)}`))
      .catch(err => console.error(`❌ Error on ${file}:`, err));
  });
}