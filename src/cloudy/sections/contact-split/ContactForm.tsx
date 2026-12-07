import { useRef } from "react";
import { useContactForm } from "./use-contact-form";

/**
 * Runs the demo-mode contact form (see use-contact-form.ts). It renders only a
 * hidden marker; the form itself stays server-rendered Astro markup.
 */
export default function ContactForm() {
	const ref = useRef<HTMLSpanElement>(null);
	useContactForm(ref);
	return <span ref={ref} hidden data-contact-anchor="" />;
}
