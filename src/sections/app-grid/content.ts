/**
 * Sample content for this section. Pass your own apps as props from the page;
 * these invented apps only make the section render on its own.
 */
import type { Props } from "./AppGrid.astro";

/** Every prop, required: the shape of the defaults below. */
type Defaults = Required<Props>;

export const defaultText: Defaults["text"] =
	"Connect Flowy to the chat, music, video, email, design and store tools your team already relies on to keep every deal moving.";

export const defaultApps: Defaults["items"] = [
	{
		glyph: "tiles",
		name: "Chatter",
		text: "Post new leads and booked calls straight into team channels.",
	},
	{
		glyph: "equalizer",
		name: "Tunely",
		text: "Play focus playlists for the sales floor while calls roll in.",
	},
	{
		glyph: "lens",
		name: "Vidra",
		text: "Turn every booked slot into a video room link sent for you.",
	},
	{
		glyph: "envelope",
		name: "Mailo",
		text: "Sync contacts to email lists and trigger follow-up campaigns.",
	},
	{
		glyph: "shapes",
		name: "Shapeboard",
		text: "Share mockups and proposals with prospects from your deals.",
	},
	{
		glyph: "bag",
		name: "Cartly",
		text: "Capture store buyers as leads and see what they order next.",
	},
];
