import {
  DataTexture,
  NearestFilter,
  RepeatWrapping,
  RGBAFormat,
  SRGBColorSpace,
} from "three";

// The "missing texture" checkerboard (magenta and black, like Source or Unreal).
// Generated in code rather than loaded from a file, so the fallback itself
// can never go missing.
const SIZE = 8; // 8×8 pixels: 4×4 squares of 2×2 pixels each
const SQUARE = 2;

const pixels = new Uint8Array(SIZE * SIZE * 4);
for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    const isMagenta =
      (Math.floor(x / SQUARE) + Math.floor(y / SQUARE)) % 2 === 0;
    const i = (y * SIZE + x) * 4;
    pixels[i] = isMagenta ? 255 : 0; // R
    pixels[i + 1] = 0; // G
    pixels[i + 2] = isMagenta ? 255 : 0; // B
    pixels[i + 3] = 255; // A
  }
}

export const missingTexture = new DataTexture(pixels, SIZE, SIZE, RGBAFormat);
missingTexture.magFilter = NearestFilter;
missingTexture.minFilter = NearestFilter;
missingTexture.wrapS = RepeatWrapping;
missingTexture.wrapT = RepeatWrapping;
missingTexture.colorSpace = SRGBColorSpace;
missingTexture.needsUpdate = true;
