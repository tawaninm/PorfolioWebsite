import type { Metadata } from "next";

/** Title, description and the share card (og and twitter) of one page; pictures are 1200x630 JPEG from scripts/og-images.py. */
export function share(title: string, description: string, image = "/og/home.jpg"): Metadata {
  const card = { title, description, images: [{ url: image, width: 1200, height: 630 }] };
  return { title, description, openGraph: { ...card, type: "website" }, twitter: { ...card, card: "summary_large_image" } };
}
