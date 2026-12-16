/** The data files keep long dashes for the PDFs; the site shows plain hyphens. */
export const plain = (text = "") =>
  text.replace(/\s—\s/g, ": ").replace(/—/g, ", ").replace(/\s?–\s?/g, (dash) => (dash.trim() === dash ? "-" : " - "));

/** Spread on an element so Thai text gets the Thai line height and is read in Thai. */
export const th = (text = "") => (/[\u0E00-\u0E7F]/.test(text) ? { lang: "th" } : {});
