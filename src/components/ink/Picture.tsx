import Image from "next/image";
import sizes from "@/data/image-sizes.json";

const known = sizes as unknown as Record<string, [number, number]>;
export const sizeOf = (src: string) => known[src] ?? [1600, 1000];

/** A picture at its own proportions. Sizes come from scripts/image-sizes.py, so the page does not jump while it loads. */
export function Picture({ src, alt, width = "(max-width: 767px) 100vw, 1200px", eager }: { src: string; alt: string; width?: string; eager?: boolean }) {
  const [w, h] = sizeOf(src);
  return <Image src={src} alt={alt} width={w} height={h} sizes={width} priority={eager} />;
}

/** A picture that fills its frame. */
export function Fill({ src, alt = "", width, eager }: { src: string; alt?: string; width: string; eager?: boolean }) {
  return <Image src={src} alt={alt} fill sizes={width} priority={eager} />;
}
