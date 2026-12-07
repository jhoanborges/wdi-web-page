/**
 * Sample content for this section. Pass your own copy and photos as props from the page;
 * these defaults only make the section render on its own (no photos: neutral shapes render).
 */
import type { Props } from "./CtaTry.astro";

/** Every prop, required: the shape of the defaults below. */
type Defaults = Required<Props>;

export const defaultText: Defaults["text"] =
	"Set up your workspace in minutes, invite your team and start booking calls, taking payments and closing deals from day one.";

export const defaultCta: NonNullable<Defaults["cta"]> = {
	label: "Start Free Trial",
	href: "/pricing",
};
