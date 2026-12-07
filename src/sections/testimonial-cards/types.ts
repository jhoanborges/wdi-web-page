/** Item types for the testimonial cards. */

/** Glyph of a company wordmark under a quote. */
export type CompanyGlyph = "smile" | "flower";

/** One testimonial. Without a photo a neutral circle with the initial renders. */
export type Testimonial = {
	quote: string;
	name: string;
	role: string;
	company?: { name: string; glyph: CompanyGlyph };
	photo?: string;
};
