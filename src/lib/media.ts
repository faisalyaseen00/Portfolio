// Resolves an image path saved by the admin panel (for example "/uploads/photo.jpg")
// to the optimisable image in src/assets/uploads/. Unknown or empty paths return undefined.
import type { ImageMetadata } from "astro";

const images = import.meta.glob<{ default: ImageMetadata }>("../assets/uploads/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}", {
  eager: true,
});

const byName = new Map(Object.entries(images).map(([path, mod]) => [path.split("/").pop()!.toLowerCase(), mod.default]));

export function media(path?: string | null): ImageMetadata | undefined {
  if (!path) return undefined;
  const name = decodeURIComponent(path.split(/[\\/]/).pop() ?? "").toLowerCase();
  return byName.get(name);
}
