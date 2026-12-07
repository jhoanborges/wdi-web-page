import { type RefObject, useEffect } from "react";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Demo-mode contact form for the section that contains `ref`. It runs only on
 * a form marked `data-demo` (the section sets it when no `action` is given):
 * - turns off the browser's own bubbles (`noValidate`) and checks the fields
 *   itself: every `[required]` field must be filled, `type="email"` must look
 *   like an address;
 * - writes each message into the field's `[data-error-for]` element, sets
 *   `aria-invalid`, and focuses the first invalid field;
 * - re-checks a field as soon as it changes after a failed attempt;
 * - on success shows the `[data-success]` status message and clears the form.
 * Without an `action` nothing is sent (demo). With an `action` (e.g. a Formspree
 * endpoint) a valid form is posted there with fetch() as FormData
 * (Accept: application/json); the status line shows `data-sending`, then
 * `data-done` or `data-failed`.
 */
export function useContactForm(ref: RefObject<HTMLElement | null>): void {
	useEffect(() => {
		const root = ref.current?.closest<HTMLElement>("[data-section]");
		const form = root?.querySelector<HTMLFormElement>("form[data-demo]");
		if (!form) return;
		const success = form.querySelector<HTMLElement>("[data-success]");
		const controller = new AbortController();
		const on = { signal: controller.signal };
		form.noValidate = true;
		let tried = false;

		const fields = () => [
			...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
				"input, textarea",
			),
		];
		const check = (field: HTMLInputElement | HTMLTextAreaElement): boolean => {
			const value = field.value.trim();
			let message = "";
			if (field.required && !value) message = field.dataset.error ?? "";
			else if (field.type === "email" && value && !EMAIL.test(value))
				message = field.dataset.invalid ?? field.dataset.error ?? "";
			const slot = form.querySelector<HTMLElement>(
				`[data-error-for="${field.name}"]`,
			);
			if (slot) {
				slot.textContent = message;
				slot.hidden = !message;
			}
			if (message) field.setAttribute("aria-invalid", "true");
			else field.removeAttribute("aria-invalid");
			return !message;
		};

		form.addEventListener(
			"submit",
			(event) => {
				event.preventDefault();
				tried = true;
				const invalid = fields().filter((f) => !check(f));
				if (invalid.length) {
					if (success) success.hidden = true;
					invalid[0].focus();
					return;
				}
				const show = (text: string | undefined) => {
					if (!success || !text) return;
					success.textContent = text;
					success.hidden = false;
					success.focus();
				};
				const action = form.getAttribute("action");
				if (!action) {
					form.reset();
					tried = false;
					show(success?.dataset.done);
					return;
				}
				show(success?.dataset.sending);
				fetch(action, {
					method: "POST",
					body: new FormData(form),
					headers: { Accept: "application/json" },
				})
					.then((res) => {
						if (!res.ok) throw new Error(String(res.status));
						form.reset();
						tried = false;
						show(success?.dataset.done);
					})
					.catch(() => show(success?.dataset.failed));
			},
			on,
		);
		form.addEventListener(
			"input",
			(event) => {
				const target = event.target as HTMLInputElement | HTMLTextAreaElement;
				if (tried && "name" in target) check(target);
			},
			on,
		);
		return () => controller.abort();
	}, [ref]);
}
