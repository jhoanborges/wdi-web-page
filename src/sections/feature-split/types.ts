/** Item types for the feature split and its three product mockups. */

/** A person shown in a mockup. Without a photo a neutral circle with the initial renders. */
export type Person = { name: string; photo?: string };

/** Booking mockup: a dark reference bar and a call-status card. */
export type BookingMock = {
	refLabel: string;
	dateLabel: string;
	statusTitle: string;
	statusText: string;
	person: Person;
};

/** Payment mockup: a receipt card with a dark title bar, three rows and a note. */
export type PaymentMock = {
	title: string;
	date: string;
	person: Person;
	amountLabel: string;
	amount: string;
	verifiedLabel: string;
	idLabel: string;
	noteLabel: string;
	note: string;
};

/** Leads mockup: a list with a dark title bar; `done: false` shows a pending spinner. */
export type LeadsMock = {
	title: string;
	total: string;
	people: (Person & { done?: boolean })[];
};

export type EyebrowIcon = "chat" | "card";
export type FeatureIcon = "copy" | "card";
export type Feature = { icon?: FeatureIcon; title: string; text: string };
export type Link = { label: string; href: string };
