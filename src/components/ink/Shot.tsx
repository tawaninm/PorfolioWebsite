import { th } from "@/lib/text";
import { Picture } from "./Picture";

/** A picture with its caption. A click opens it large in the Viewer around it. */
export default function Shot({ src, alt, caption, width, eager }: { src: string; alt: string; caption?: string; width?: string; eager?: boolean }) {
  return (
    <figure className="shot">
      <button type="button" data-zoom={src} data-alt={caption ?? alt} aria-label={`Enlarge: ${caption ?? alt}`}>
        <Picture src={src} alt={alt} width={width} eager={eager} />
      </button>
      {caption && <figcaption {...th(caption)}>{caption}</figcaption>}
    </figure>
  );
}
