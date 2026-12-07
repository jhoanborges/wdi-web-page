/**
 * Home page (v1) content: one object per section, in page order. Edit the copy and
 * photos here; src/pages/index.astro only places the sections.
 */
import type { ComponentProps } from "astro/types";
import { photos, photoUrl } from "../data/photos";
import { contact as contactInfo } from "../data/site";
import type AppGrid from "../sections/app-grid/AppGrid.astro";
import type ContactPanel from "../sections/contact-panel/ContactPanel.astro";
import type CtaTry from "../sections/cta-try/CtaTry.astro";
import type DarkSplit from "../sections/dark-split/DarkSplit.astro";
import type FeatureSplit from "../sections/feature-split/FeatureSplit.astro";
import type HeroLeads from "../sections/hero-leads/HeroLeads.astro";
import type LogoMarquee from "../sections/logo-marquee/LogoMarquee.astro";
import type RemoteSplit from "../sections/remote-split/RemoteSplit.astro";
import type TestimonialCards from "../sections/testimonial-cards/TestimonialCards.astro";

const avatar = (key: Parameters<typeof photoUrl>[0], size: number) =>
	photoUrl(key, size, size);

export const hero = {
	title: ["Capture more", "leads every day,", "with Flowy."],
	text: "Skip the cold outreach and fill your calendar with qualified leads on one simple platform.",
	form: {
		label: "Work email",
		placeholder: "Your work email address",
		buttonLabel: "Start Free Trial",
		action: "/pricing",
		method: "get",
	},
	trust: {
		title: "Used by 6,287 teams",
		rating: "4.1/5",
		reviews: "(14k ratings)",
		stars: 5,
	},
	photo: photoUrl("hLaptop", 335, 409),
	photoAlt: photos.hLaptop.alt,
	booking: {
		title: "Call Scheduled",
		person: {
			name: "Owen Mercer",
			role: "Founder, Brightloop",
			photo: avatar("hAvatarGlasses", 50),
		},
		descriptionLabel: "Agenda",
		timeLabel: "Time",
	},
	toast: { text: "Demo booked by", name: "Daniel K." },
} satisfies ComponentProps<typeof HeroLeads>;

export const logos = {
	logos: [
		{ name: "Starlo", style: "spark" },
		{ name: "glimmo", style: "tm" },
		{ name: "brisk", style: "chevron" },
		{ name: "Cube|Works", style: "boxed" },
		{ name: "Tessel", style: "pinwheel" },
	],
} satisfies ComponentProps<typeof LogoMarquee>;

export const splitBooking = {
	mockup: "booking",
	layout: "left-wide",
	padTop: true,
	eyebrow: "Schedule in Seconds",
	eyebrowIcon: "chat",
	title: ["Reach new leads", "without any friction."],
	text: "Flowy shares your live availability, confirms every slot on the spot and drops new meetings into your team's calendar.",
	booking: {
		refLabel: "Call Ref",
		dateLabel: "Time Slot",
		statusTitle: "Call Status",
		statusText: "Confirmed",
		person: { name: "Marcus Hale", photo: avatar("hAvatarNavy", 49) },
	},
} satisfies ComponentProps<typeof FeatureSplit>;

export const splitPayment = {
	mockup: "payment",
	layout: "right",
	eyebrow: "Instant Checkout",
	eyebrowIcon: "card",
	title: ["Collect payments right", "after every call."],
	text: "Send a secure payment link before the call ends and watch the money land in your account the very same day.",
	payment: {
		title: "Payment",
		date: "Today",
		person: { name: "Ethan Brooks", photo: avatar("hAvatarBeard", 50) },
		amountLabel: "Total",
		amount: "$450 USD",
		verifiedLabel: "Approved",
		idLabel: "Reference",
		noteLabel: "Note:",
		note: "The client added this message when paying the invoice online.",
	},
} satisfies ComponentProps<typeof FeatureSplit>;

export const splitLeads = {
	mockup: "leads",
	layout: "left",
	eyebrow: "",
	title: ["Find the leads that turn", "into customers fast."],
	text: "Flowy scores every new contact and surfaces the ones most likely to buy, so your team calls them first.",
	cta: { label: "Start Free Trial", href: "/pricing" },
	features: [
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
	],
	leads: {
		title: "New Leads",
		total: "29,517 total",
		people: [
			{ name: "Ethan Brooks", photo: avatar("hAvatarBeard", 47), done: true },
			{ name: "Liam Carter", photo: avatar("hAvatarWhiteTee", 47), done: true },
			{ name: "Noah Bennett", photo: avatar("hAvatarJacket", 47), done: true },
			{ name: "Lucas Reid", photo: avatar("hAvatarCrew", 47), done: false },
			{
				name: "Owen Foster",
				photo: avatar("hAvatarDarkHair", 47),
				done: false,
			},
		],
	},
} satisfies ComponentProps<typeof FeatureSplit>;

export const testimonials = {
	id: "reviews",
	title: ["Hear it from our customers.", "Over 1400+ teams rely on us."],
	items: [
		{
			quote:
				'"Flowy runs our whole pipeline now. Our reps booked demos from day one and nobody needed a single training call."',
			name: "Daniel Price",
			role: "Founder & CEO",
			company: { name: "Kettlebyte", glyph: "smile" },
			photo: avatar("hQuoteOutdoor", 42),
		},
		{
			quote:
				'"I never thought lead routing could feel this personal. I had doubts at first, but one week with Flowy changed my mind."',
			name: "Marcus Webb",
			role: "Lead Product Manager",
			company: { name: "Orbiton", glyph: "flower" },
			photo: avatar("hQuoteCurly", 42),
		},
		{
			quote:
				'"Our demo calendar filled up in a month. Prospects book themselves, pay upfront and get follow-ups right on time."',
			name: "Ryan Cole",
			role: "Head of Growth",
			company: { name: "Kettlebyte", glyph: "smile" },
			photo: avatar("hQuoteOffice", 42),
		},
	],
} satisfies ComponentProps<typeof TestimonialCards>;

export const darkSplit = {
	title: ["Start fast &", "easy with Flowy."],
	text: "Link your calendar, inbox and payment tools in minutes and let Flowy take care of the busywork.",
	cta: { label: "Start Free Trial", href: "/pricing" },
	photo: photoUrl("hPhone", 276, 349),
	photoAlt: photos.hPhone.alt,
	photo2: photoUrl("hSmileOutdoor", 244, 319),
	photo2Alt: photos.hSmileOutdoor.alt,
} satisfies ComponentProps<typeof DarkSplit>;

export const remoteSplit = {
	eyebrow: "Work From Anywhere",
	title: ["Hybrid teams stay in", "sync with smarter tools."],
	items: [
		"Run unlimited projects. Keep every task on track.",
		"Store every file safely. Share it from the cloud.",
	],
	progress: {
		title: "Progress",
		progress: 46,
		startLabel: "Kickoff",
		endLabel: "Launch",
	},
	profile: {
		name: "Henry Walsh",
		role: "Project Lead",
		photo: avatar("hAvatarSuit", 34),
		rows: ["Client ID", "Last Seen", "Assigned Task"],
	},
} satisfies ComponentProps<typeof RemoteSplit>;

export const apps = {
	id: "integrations",
	title: "Works with all the apps you use",
	text: "Connect Flowy to the chat, music, video, email, design and store tools your team already relies on to keep every deal moving.",
	items: [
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
	],
} satisfies ComponentProps<typeof AppGrid>;

export const ctaTry = {
	title: "Try Flowy free",
	text: "Set up your workspace in minutes, invite your team and start booking calls, taking payments and closing deals from day one.",
	cta: { label: "Start Free Trial", href: "/pricing" },
	note: "No card needed to start",
	photos: [
		{ src: photoUrl("hTryLaugh", 95, 111), alt: photos.hTryLaugh.alt },
		{ src: photoUrl("hTryGlasses", 137, 81), alt: photos.hTryGlasses.alt },
		{ src: avatar("hTryBald", 106), alt: photos.hTryBald.alt },
		{ src: photoUrl("hTryBlueShirt", 137, 80), alt: photos.hTryBlueShirt.alt },
	],
} satisfies ComponentProps<typeof CtaTry>;

/** Contact block at the foot of the landing page (the header and footer link to /#contact). */
export const contact = {
	id: "contact",
	title: ["Talk to Our Team"],
	text: "Questions about plans, setup or a feature you would like to see? Send us a note below or call one of our offices, and a member of our team will get back to you.",
	info: [
		...contactInfo.offices.map((o) => ({
			label: o.label,
			lines: o.lines.map((text) => ({ text })),
		})),
		{
			label: "Call Us",
			lines: contactInfo.phones.map((p) => ({ text: p.display, href: p.href })),
		},
	],
	form: {
		fields: [
			{ name: "name", label: "Name", type: "text", autocomplete: "name" },
			{ name: "email", label: "Email", type: "email", autocomplete: "email" },
			{ name: "message", label: "Message", type: "textarea" },
		],
		submit: "Send Message",
		sent: "Thanks! Your message is on its way to our team.",
		invalid: "Please fill in the highlighted fields.",
		label: "Contact form",
	},
} satisfies ComponentProps<typeof ContactPanel>;
