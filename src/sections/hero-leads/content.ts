/**
 * Sample content for this section. Pass your own copy as props from the page;
 * these defaults only make the section render on its own (no photos: neutral slots render).
 */
import type { Props } from "./HeroLeads.astro";

/** Every prop, required: the shape of the defaults below. */
type Defaults = Required<Props>;

export const defaultTitle: Defaults["title"] = [
	"Capture more",
	"leads every day,",
	"with Flowy.",
];

export const defaultText: Defaults["text"] =
	"Skip the cold outreach and fill your calendar with qualified leads on one simple platform.";

export const defaultForm: NonNullable<Defaults["form"]> = {
	label: "Work email",
	placeholder: "Your work email address",
	buttonLabel: "Start Free Trial",
	action: "/sign-up",
	method: "get",
};

export const defaultTrust: NonNullable<Defaults["trust"]> = {
	title: "Used by 6,287 teams",
	rating: "4.1/5",
	reviews: "(14k ratings)",
	stars: 5,
};

export const defaultBooking: Defaults["booking"] = {
	title: "Call Scheduled",
	person: { name: "Owen Mercer", role: "Founder, Brightloop" },
	descriptionLabel: "Agenda",
	timeLabel: "Time",
};

export const defaultToast: Defaults["toast"] = {
	text: "Demo booked by",
	name: "Daniel K.",
};
