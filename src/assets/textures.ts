import blockFaceUrl from "./block-face.png";
import paddleUrl from "./paddle.png";

// Every game texture, imported once so Vite can process it (hashed file names
// in production builds). Refer to textures by name: TypeScript turns a typo
// such as "padle" into a compile error instead of a missing image at runtime.
export const textures = {
  block: blockFaceUrl,
  paddle: paddleUrl,
} as const;

export type TextureName = keyof typeof textures;
