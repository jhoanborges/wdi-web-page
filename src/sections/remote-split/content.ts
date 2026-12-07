/**
 * Sample content for this section. Pass your own copy as props from the page;
 * these defaults only make the section render on its own (no photo: an initial renders).
 */
import type { Props } from "./RemoteSplit.astro";

/** Every prop, required: the shape of the defaults below. */
type Defaults = Required<Props>;

export const defaultTitle: Defaults["title"] = [
	"Hybrid teams stay in",
	"sync with smarter tools.",
];

export const defaultItems: Defaults["items"] = [
	"Run unlimited projects. Keep every task on track.",
	"Store every file safely. Share it from the cloud.",
];

export const defaultProgress: Defaults["progress"] = {
	title: "Progress",
	progress: 46,
	startLabel: "Kickoff",
	endLabel: "Launch",
};

export const defaultProfile: Defaults["profile"] = {
	name: "Henry Walsh",
	role: "Project Lead",
	rows: ["Client ID", "Last Seen", "Assigned Task"],
};
