import sharp from "sharp";

// Abstraksjon mot bildeprosessering, så use-casene ikke kjenner til sharp og testene kan bruke en enkel erstatning
export interface ImageProcessor {
  processPersonImage(input: Buffer): Promise<Buffer>;
  processGameBanner(input: Buffer): Promise<Buffer>;
}

export class InvalidImageError extends Error {
  constructor() {
    super("Fila er ikke et bilde som kan leses.");
    this.name = "InvalidImageError";
  }
}

const webpQuality = 85;

// Beskjærer midten til målformatet før skalering, så bildet ikke strekkes
async function cropResizeToWebp(input: Buffer, width: number, height: number): Promise<Buffer> {
  try {
    return await sharp(input)
      .resize(width, height, { fit: "cover", position: "centre", kernel: "mitchell" })
      .webp({ quality: webpQuality })
      .toBuffer();
  } catch {
    throw new InvalidImageError();
  }
}

// Konverterer og skalerer bilder med sharp
export const sharpImageProcessor: ImageProcessor = {
  // Profilbilder: 256x256 px, WebP
  processPersonImage: (input) => cropResizeToWebp(input, 256, 256),

  // Spillbannere: 1200x400 px, WebP
  processGameBanner: (input) => cropResizeToWebp(input, 1200, 400),
};
