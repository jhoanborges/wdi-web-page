/**
 * Sample content for this section. Pass your own quotes as props from the page;
 * these defaults only make the section render on its own (no photos: initials render).
 */
import type { Props } from "./TestimonialCards.astro";

/** Every prop, required: the shape of the defaults below. */
type Defaults = Required<Props>;

export const defaultTitle: Defaults["title"] = [
	"Hear it from our customers.",
	"Over 1400+ teams rely on us.",
];

export const defaultItems: Defaults["items"] = [
	{
		quote:
			'"Flowy runs our whole pipeline now. Our reps booked demos from day one and nobody needed a single training call."',
		name: "Daniel Price",
		role: "Founder & CEO",
		company: { name: "Kettlebyte", glyph: "smile" },
	},
	{
		quote:
			'"I never thought lead routing could feel this personal. I had doubts at first, but one week with Flowy changed my mind."',
		name: "Marcus Webb",
		role: "Lead Product Manager",
		company: { name: "Orbiton", glyph: "flower" },
	},
	{
		quote:
			'"Our demo calendar filled up in a month. Prospects book themselves, pay upfront and get follow-ups right on time."',
		name: "Ryan Cole",
		role: "Head of Growth",
		company: { name: "Kettlebyte", glyph: "smile" },
	},
];
