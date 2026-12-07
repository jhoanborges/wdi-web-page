/**
 * Sample content for this section. Pass your own copy and photos as props from the page;
 * these defaults only make the section render on its own (no photos: neutral slots render).
 */
import type { Props } from "./DarkSplit.astro";

/** Every prop, required: the shape of the defaults below. */
type Defaults = Required<Props>;

export const defaultTitle: Defaults["title"] = [
	"Start fast &",
	"easy with Flowy.",
];

export const defaultText: Defaults["text"] =
	"Link your calendar, inbox and payment tools in minutes and let Flowy take care of the busywork.";

export const defaultCta: NonNullable<Defaults["cta"]> = {
	label: "Start Free Trial",
	href: "/pricing",
};
