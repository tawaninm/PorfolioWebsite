import type { Palette } from "@/data/site";
import { calm } from "./engine";

export interface Cut {
  word: string;
  palette: Palette;
  /** The full-screen special move. Without it: a band across the page. */
  move?: boolean;
}

/** A manga cut-in. Nothing happens in Recruiter view or with reduced motion. */
export const cutIn = (cut: Cut) => !calm() && dispatchEvent(new CustomEvent<Cut>("cut-in", { detail: cut }));
