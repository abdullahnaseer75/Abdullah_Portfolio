import sharp from "sharp";
import { existsSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const publicDir = join(root, "public");
const source = join(publicDir, "profile-source.jpg");
const avatarOut = join(publicDir, "profile-avatar.png");

const withFavicons = process.argv.includes("--favicons");

function getAvatarCrop(metadata) {
  const width = metadata.width ?? 1147;
  const height = metadata.height ?? 1371;
  const size = Math.round(Math.min(width * 0.52, height * 0.42));
  const left = Math.round((width - size) / 2);
  const top = Math.round(height * 0.1);

  return { left, top, width: size, height: size };
}

async function createAvatar(inputPath) {
  const metadata = await sharp(inputPath).metadata();
  const crop = getAvatarCrop(metadata);

  return sharp(inputPath)
    .extract(crop)
    .resize(256, 256, { fit: "cover", position: "center" })
    .sharpen()
    .png()
    .toBuffer();
}

async function main() {
  if (!existsSync(source)) {
    throw new Error(`Missing source image: ${source}`);
  }

  console.log(`Using source photo: ${source}`);

  const avatarBuffer = await createAvatar(source);
  writeFileSync(avatarOut, avatarBuffer);

  if (withFavicons) {
    const appDir = join(root, "app");
    const iconOut = join(appDir, "icon.png");
    const appleIconOut = join(appDir, "apple-icon.png");

    await sharp(avatarBuffer)
      .resize(192, 192, { fit: "cover", position: "center" })
      .png()
      .toFile(iconOut);

    await sharp(avatarBuffer)
      .resize(180, 180, { fit: "cover", position: "center" })
      .png()
      .toFile(appleIconOut);

    console.log("Generated profile-avatar.png, icon.png, and apple-icon.png.");
    return;
  }

  console.log("Generated profile-avatar.png (favicons unchanged).");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
