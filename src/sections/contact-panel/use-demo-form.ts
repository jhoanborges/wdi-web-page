import { type RefObject, useEffect, useState } from "react";

export type FormState = "idle" | "invalid" | "sending" | "sent" | "error";

/**
 * Demo submit handling for the server-rendered form that contains `ref`. There is no backend:
 * on submit the hook checks the required fields with the browser's own validation, marks each
 * invalid field with aria-invalid and focuses the first one; when everything is valid it clears
 * the form and reports "sent". Fields are re-checked as the visitor types.
 * When the form has an `action` (e.g. a Formspree endpoint), a valid submit is sent there with
 * fetch() as FormData (Accept: application/json): "sending" while it goes, then "sent" or "error".
 * Without an action it stays a demo and reports "sent" right away.
 */
export function useDemoForm(ref: RefObject<HTMLElement | null>): FormState {
	const [state, setState] = useState<FormState>("idle");

	useEffect(() => {
		const form = ref.current?.closest("form");
		if (!form) return;
		const fields = () => [
			...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
				"input:not([type=submit]), textarea",
			),
		];

		const mark = (field: HTMLInputElement | HTMLTextAreaElement) => {
			if (field.checkValidity()) field.removeAttribute("aria-invalid");
			else field.setAttribute("aria-invalid", "true");
		};
		const onSubmit = (event: SubmitEvent) => {
			event.preventDefault();
			const all = fields();
			all.forEach(mark);
			const firstInvalid = all.find((f) => !f.checkValidity());
			if (firstInvalid) {
				firstInvalid.focus();
				setState("invalid");
				return;
			}
			const action = form.getAttribute("action");
			if (!action) {
				form.reset();
				setState("sent");
				return;
			}
			setState("sending");
			fetch(action, {
				method: "POST",
				body: new FormData(form),
				headers: { Accept: "application/json" },
			})
				.then((res) => {
					if (!res.ok) throw new Error(String(res.status));
					form.reset();
					setState("sent");
				})
				.catch(() => setState("error"));
		};
		const onInput = (event: Event) => {
			const field = event.target as HTMLInputElement;
			if (field.hasAttribute("aria-invalid")) mark(field);
		};

		form.noValidate = true;
		form.addEventListener("submit", onSubmit);
		form.addEventListener("input", onInput);
		return () => {
			form.removeEventListener("submit", onSubmit);
			form.removeEventListener("input", onInput);
		};
	}, [ref]);

	return state;
}
