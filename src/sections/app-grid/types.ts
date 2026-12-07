/** Item types for the app grid. */
import type { GlyphName } from "./glyphs";

/** One app: an original glyph (see glyphs.ts), a name and a line of text. */
export type App = { name: string; text: string; glyph: GlyphName };
