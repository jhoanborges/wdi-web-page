/**
 * Item types and sample content for the contact panel. Pass your own details as props from the
 * page; these defaults only make the section render on its own.
 */
import type { Props } from "./ContactPanel.astro";

/** Every prop, required: the shape of the defaults below. */
type Defaults = Required<Props>;
export type InfoBlock = Defaults["info"][number];

export const defaultInfo: Defaults["info"] = [
	{
		label: "Office hours",
		lines: [{ text: "Monday to Friday" }, { text: "9:00 am to 5:00 pm" }],
	},
	{
		label: "Office",
		lines: [{ text: "100 Example Street," }, { text: "Springfield, USA" }],
	},
	{
		label: "Call us",
		lines: [{ text: "+1-555-010-0000", href: "tel:+15550100000" }],
	},
];
export const defaultForm: Defaults["form"] = {
	fields: [
		{ name: "name", label: "Name", type: "text", autocomplete: "name" },
		{ name: "email", label: "Email", type: "email", autocomplete: "email" },
		{ name: "message", label: "Message", type: "textarea" },
	],
	submit: "Send Message",
	sent: "Thanks! Your message is on its way. We reply within one working day.",
	invalid: "Please fill in the highlighted fields.",
};
