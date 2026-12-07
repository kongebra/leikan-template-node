import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { InvalidImageError, sharpImageProcessor } from "../../src/common/image-processor.ts";

// Lager et ensfarget PNG-bilde i minnet
const lagPng = (width: number, height: number): Promise<Buffer> =>
  sharp({ create: { width, height, channels: 3, background: "steelblue" } })
    .png()
    .toBuffer();

describe("sharpImageProcessor", () => {
  it("ProcessPersonImage_LiggendeBilde_GirKvadratiskWebp", async () => {
    const input = await lagPng(600, 300);

    const result = await sharpImageProcessor.processPersonImage(input);

    const metadata = await sharp(result).metadata();
    expect(metadata.format).toBe("webp");
    expect(metadata.width).toBe(256);
    expect(metadata.height).toBe(256);
  });

  it("ProcessGameBanner_StaendeBilde_GirBannerWebp", async () => {
    const input = await lagPng(300, 600);

    const result = await sharpImageProcessor.processGameBanner(input);

    const metadata = await sharp(result).metadata();
    expect(metadata.format).toBe("webp");
    expect(metadata.width).toBe(1200);
    expect(metadata.height).toBe(400);
  });

  it("ProcessPersonImage_IkkeEtBilde_Kaster", async () => {
    const input = Buffer.from("ikke et bilde");

    await expect(sharpImageProcessor.processPersonImage(input)).rejects.toThrow(InvalidImageError);
  });

  it("ProcessPersonImage_BeskjaererMidtenIStedetForAaStrekke", async () => {
    // Venstre halvdel er rød og høyre halvdel er blå, så midtbeskjæringen beholder begge halvdelene
    const left = await sharp({ create: { width: 300, height: 300, channels: 3, background: "red" } }).png().toBuffer();
    const right = await sharp({ create: { width: 300, height: 300, channels: 3, background: "blue" } }).png().toBuffer();
    const input = await sharp({ create: { width: 600, height: 300, channels: 3, background: "white" } })
      .composite([
        { input: left, left: 0, top: 0 },
        { input: right, left: 300, top: 0 },
      ])
      .png()
      .toBuffer();

    const result = await sharpImageProcessor.processPersonImage(input);

    const { data, info } = await sharp(result).raw().toBuffer({ resolveWithObject: true });
    const pixel = (x: number, y: number) => {
      const offset = (y * info.width + x) * info.channels;
      return [data[offset] ?? 0, data[offset + 2] ?? 0];
    };
    const [redLeft, blueLeft] = pixel(20, 128);
    const [redRight, blueRight] = pixel(235, 128);
    expect(redLeft).toBeGreaterThan(200);
    expect(blueLeft).toBeLessThan(60);
    expect(blueRight).toBeGreaterThan(200);
    expect(redRight).toBeLessThan(60);
  });
});
