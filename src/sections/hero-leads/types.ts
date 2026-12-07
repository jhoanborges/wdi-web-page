/** Item types for the lead hero. */

/** The "call scheduled" card in the mockup. Without a photo a neutral circle with the initial renders. */
export type BookingCard = {
	title: string;
	person: { name: string; role: string; photo?: string };
	descriptionLabel: string;
	timeLabel: string;
};

/** The confirmation toast under the mockup: "<text> <name>". */
export type Toast = { text: string; name: string };

/** The email sign-up form. The email goes to `action` as the `email` field. */
export type HeroForm = {
	label: string;
	placeholder: string;
	buttonLabel: string;
	action: string;
	method?: "get" | "post";
};

/** Social proof under the form. `stars` is how many of the five stars are filled. */
export type Trust = {
	title: string;
	rating: string;
	reviews: string;
	stars?: number;
};
