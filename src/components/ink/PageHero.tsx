import Early from "./Early";
import InkArt from "./InkArt";
import type { Art } from "./engine";

/** Opening of an inner page: the name on the colour field, the drawing over it, the intro in a manga caption box. */
export default function PageHero({ art, title, intro }: { art: Art; title: string; intro: string }) {
  return (
    <section className="hero sub">
      <Early art={art} />
      <div className="bar" />
      <div className="frame">
        <div className="disc" />
      </div>
      <InkArt art={art} />
      <div className="copy">
        <h1>{title}</h1>
        <p className="say">{intro}</p>
      </div>
    </section>
  );
}
