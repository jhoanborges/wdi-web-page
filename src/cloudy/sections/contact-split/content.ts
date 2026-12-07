/**
 * Types and sample copy for the contact section. Pages pass their own props
 * (the contact page reads phone and email from src/data/site.ts); these
 * defaults only make <ContactSplit /> render on its own.
 */

export interface ContactDetail {
	/** Bold label, e.g. "Phone:". */
	label: string;
	/** Value as shown. */
	value: string;
	/** Optional link, e.g. "tel:+15550104242" or "mailto:hello@example.com". */
	href?: string;
}

export interface FormField {
	label: string;
	placeholder: string;
	/** Message shown under the field when it is empty or invalid. */
	error: string;
}

export interface FormCopy {
	firstName: FormField;
	lastName: FormField;
	email: FormField & { invalid: string };
	subject: Omit<FormField, "error">;
	message: FormField;
	submit: string;
	/** Shown after a valid submission (sent to `action`, or demo mode). */
	success: string;
	/** Shown while the form posts to `action`. */
	sending?: string;
	/** Shown when the post to `action` fails. */
	failed?: string;
}

export const defaultTitle = "Say hello";
export const defaultText =
	"Write to us about questions, help or partnership ideas. We're glad to help you out!";
export const defaultInfoTitle = "How to reach us:";

export const defaultDetails: ContactDetail[] = [
	{ label: "Phone:", value: "(555) 010-4242", href: "tel:+15550104242" },
	{
		label: "Email:",
		value: "hello@example.com",
		href: "mailto:hello@example.com",
	},
];

export const defaultForm: FormCopy = {
	firstName: {
		label: "First name",
		placeholder: "First name",
		error: "Please enter your first name.",
	},
	lastName: {
		label: "Last name",
		placeholder: "Last name",
		error: "Please enter your last name.",
	},
	email: {
		label: "Email",
		placeholder: "Your email",
		error: "Please enter your email.",
		invalid: "Please enter a valid email address.",
	},
	subject: { label: "Subject", placeholder: "Add a subject line" },
	message: {
		label: "Message",
		placeholder: "Write your message here",
		error: "Please write a short message.",
	},
	submit: "Send Your Message Now",
	success:
		"Thanks, your message is on its way. We'll reply within one business day.",
};
