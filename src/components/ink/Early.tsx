import type { Art } from "./engine";

/**
 * Fetch the drawing with the page: a script asks for it later, so the browser cannot see it coming.
 * At normal priority: ahead of the headline font on a slow line, it makes the headline jump.
 * As plain HTML, because React turns its own link elements and preload() into a fetch that also runs for pages that are only linked to.
 */
export default function Early({ art }: { art: Art }) {
  return <div hidden dangerouslySetInnerHTML={{ __html: `<link rel="preload" as="image" href="/ink/m-${art}.webp">` }} />;
}
