/**
 * Sample content for this section. Pass your own logos as props from the page;
 * these invented brands only make the section render on its own.
 */
import type { Props } from "./LogoMarquee.astro";

/** Every prop, required: the shape of the defaults below. */
type Defaults = Required<Props>;

export const defaultLogos: Defaults["logos"] = [
	{ name: "Starlo", style: "spark" },
	{ name: "glimmo", style: "tm" },
	{ name: "brisk", style: "chevron" },
	{ name: "Cube|Works", style: "boxed" },
	{ name: "Tessel", style: "pinwheel" },
];
