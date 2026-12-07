/** Item types for the logo marquee. */

/** Glyph and lettering style of a client wordmark. */
export type LogoStyle = "spark" | "tm" | "chevron" | "boxed" | "pinwheel";

/** A client wordmark. For "boxed", write the name as "First|Second" (the tile sits between). */
export type Logo = { name: string; style: LogoStyle };
