import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function removeNearWhiteBackground(buffer, width, height, channels) {
  const data = Buffer.from(buffer);

  for (let i = 0; i < data.length; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const alphaIndex = i + 3;

    if (r > 235 && g > 235 && b > 235) {
      data[alphaIndex] = 0;
      continue;
    }

    if (channels === 3) {
      data[alphaIndex] = 255;
    }
  }

  return data;
}

async function processLogoBuffer(imageBuffer) {
  const { data, info } = await sharp(imageBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const processed = removeNearWhiteBackground(
    data,
    info.width,
    info.height,
    info.channels
  );

  return sharp(processed, {
    raw: {
      width: info.width,
      height: info.height,
      channels: info.channels,
    },
  }).png({ quality: 100 });
}

async function cropLogo() {
  const input = path.join(__dirname, "..", "jakkalaslogo.png");
  const output = path.join(__dirname, "..", "public", "logo.png");
  const outputCropped = path.join(__dirname, "..", "public", "logo-cropped.png");
  const outputHeader = path.join(__dirname, "..", "public", "logo-header.png");

  const metadata = await sharp(input).metadata();
  console.log("Original dimensions:", metadata.width, "x", metadata.height);

  const trimmed = await sharp(input)
    .trim({ threshold: 15 })
    .toBuffer({ resolveWithObject: true });

  console.log(
    "Trimmed dimensions:",
    trimmed.info.width,
    "x",
    trimmed.info.height
  );

  const processed = await processLogoBuffer(trimmed.data);
  const processedMeta = await processed.metadata();

  await processed.clone().toFile(output);
  await processed.clone().toFile(outputCropped);
  await processed
    .clone()
    .resize({ height: 80, withoutEnlargement: false })
    .toFile(outputHeader);

  console.log("Final dimensions:", processedMeta.width, "x", processedMeta.height);
  console.log("Logo processed and saved successfully.");
}

cropLogo().catch(console.error);
