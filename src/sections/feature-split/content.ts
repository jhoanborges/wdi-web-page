/**
 * Sample content for this section. Pass your own copy as props from the page;
 * these defaults only make the section render on its own. People have no photo
 * here (a neutral initial circle renders); pages pass photo URLs.
 */
import type { Props } from "./FeatureSplit.astro";

/** Every prop, required: the shape of the defaults below. */
type Defaults = Required<Props>;

export const defaultTitle: Defaults["title"] = [
	"Reach new leads",
	"without any friction.",
];

export const defaultText: Defaults["text"] =
	"Flowy shares your live availability, confirms every slot on the spot and drops new meetings into your team's calendar.";

export const defaultBooking: Defaults["booking"] = {
	refLabel: "Call Ref",
	dateLabel: "Time Slot",
	statusTitle: "Call Status",
	statusText: "Confirmed",
	person: { name: "Marcus Hale" },
};

export const defaultPayment: Defaults["payment"] = {
	title: "Payment",
	date: "Today",
	person: { name: "Ethan Brooks" },
	amountLabel: "Total",
	amount: "$450 USD",
	verifiedLabel: "Approved",
	idLabel: "Reference",
	noteLabel: "Note:",
	note: "The client added this message when paying the invoice online.",
};

export const defaultLeads: Defaults["leads"] = {
	title: "New Leads",
	total: "29,517 total",
	people: [
		{ name: "Ethan Brooks", done: true },
		{ name: "Liam Carter", done: true },
		{ name: "Noah Bennett", done: true },
		{ name: "Lucas Reid", done: false },
		{ name: "Owen Foster", done: false },
	],
};

export const defaultFeatures: Defaults["features"] = [
	{
		icon: "copy",
		title: "Quick to Set Up",
		text: "Import your contacts and start booking in a few minutes.",
	},
	{
		icon: "card",
		title: "Safe Payments",
		text: "Every charge is encrypted and checked before it clears.",
	},
];
