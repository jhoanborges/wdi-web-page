import { type RefObject, useEffect } from "react";
import { setFlag } from "./flag";

/**
 * Desktop morphing panel (Stripe-style) for the header that contains `ref`: every menu opens in ONE
 * panel that animates its width, height and position between triggers while the contents fade and
 * slide in the direction of travel. Hover or click opens it; Arrow keys, Escape and Tab work;
 * reduced motion swaps the animation for an instant change. The panel's left edge lines up with its trigger.
 *
 * Hooks in the markup: `[data-trigger]`, `[data-panel]`, `[data-box]`, `[data-morph]`.
 * The markup styles the state this sets: `data-menu-open` and `data-morphing` on the root,
 * `data-active` on panels, `aria-expanded`, and the --w / --h / --x /
 * --max / --from custom properties.
 */

/** Largest side gutter (px) kept around the panel, and its share of the header width below that. */
const MAX_GUTTER = 24;
const GUTTER_SHARE = 0.04;
/** How far (px) panel contents slide when the panel moves to another trigger. */
const SLIDE_DISTANCE = 28;
/** Delay before the panel closes after the pointer leaves, so it can cross gaps. */
const CLOSE_DELAY_MS = 180;
/** A click this soon after a hover-open keeps the panel open instead of closing it. */
const HOVER_CLICK_GRACE_MS = 400;

export function useMorphMenu(ref: RefObject<HTMLElement | null>): void {
	useEffect(() => {
		const root = ref.current?.closest<HTMLElement>("[data-section]");
		if (!root) return;
		const ac = new AbortController();
		const on = { signal: ac.signal };
		const reduce = () =>
			window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const triggers = [
			...root.querySelectorAll<HTMLButtonElement>("[data-trigger]"),
		];
		const panels = [...root.querySelectorAll<HTMLElement>("[data-panel]")];
		const box = root.querySelector<HTMLElement>("[data-box]");
		const morph = root.querySelector<HTMLElement>("[data-morph]");
		let active = -1;
		let closeTimer = 0;
		let hoverOpenedAt = 0;

		const place = (i: number) => {
			if (!box || !morph) return;
			const panel = panels[i];
			const mr = morph.getBoundingClientRect();
			const pad = Math.min(MAX_GUTTER, mr.width * GUTTER_SHARE);
			// Cap the panel at the visible width (minus the gutters) before measuring it.
			const room =
				Math.min(mr.width, document.documentElement.clientWidth) - 2 * pad;
			panels.forEach((p) => p.style.setProperty("--max", `${room}px`));
			const w = Math.min(panel.offsetWidth, room);
			const h = panel.offsetHeight;
			const tr = triggers[i].getBoundingClientRect();
			// Left edge on the trigger's left edge, kept inside the gutters.
			const x = Math.max(pad, Math.min(tr.left - mr.left, mr.width - w - pad));
			box.style.setProperty("--w", `${w}px`);
			box.style.setProperty("--h", `${h}px`);
			box.style.setProperty("--x", `${x}px`);
		};

		const open = (i: number) => {
			window.clearTimeout(closeTimer);
			if (i === active) return;
			const prev = active;
			setFlag(root, "morphing", prev !== -1 && !reduce());
			panels.forEach((p, k) => {
				// Panels slide in from the side of travel and out to the other side.
				const offset =
					prev === -1
						? 0
						: k === i
							? i > prev
								? SLIDE_DISTANCE
								: -SLIDE_DISTANCE
							: i > prev
								? -SLIDE_DISTANCE
								: SLIDE_DISTANCE;
				p.style.setProperty("--from", `${offset}px`);
				setFlag(p, "active", k === i);
			});
			triggers.forEach((t, k) =>
				t.setAttribute("aria-expanded", String(k === i)),
			);
			place(i);
			active = i;
			setFlag(root, "menu-open", true);
		};

		const close = (focusTrigger = false) => {
			window.clearTimeout(closeTimer);
			if (active === -1) return;
			const was = active;
			triggers.forEach((t) => t.setAttribute("aria-expanded", "false"));
			panels.forEach((p) => setFlag(p, "active", false));
			setFlag(root, "menu-open", false);
			setFlag(root, "morphing", false);
			active = -1;
			if (focusTrigger) triggers[was]?.focus();
		};
		const closeSoon = () => {
			window.clearTimeout(closeTimer);
			closeTimer = window.setTimeout(() => close(), CLOSE_DELAY_MS);
		};

		triggers.forEach((t, i) => {
			t.addEventListener(
				"click",
				() => {
					// A click right after the hover opened this panel keeps it open instead of closing it.
					if (
						active === i &&
						performance.now() - hoverOpenedAt > HOVER_CLICK_GRACE_MS
					)
						close();
					else open(i);
				},
				on,
			);
			t.addEventListener(
				"pointerenter",
				(e) => {
					if (e.pointerType !== "mouse" || active === i) return;
					open(i);
					hoverOpenedAt = performance.now();
				},
				on,
			);
			t.addEventListener("pointerleave", closeSoon, on);
			t.addEventListener(
				"keydown",
				(e) => {
					if (e.key === "ArrowDown") {
						e.preventDefault();
						open(i);
						panels[i].querySelector<HTMLElement>("a, button")?.focus();
					} else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
						e.preventDefault();
						const n =
							(i + (e.key === "ArrowRight" ? 1 : -1) + triggers.length) %
							triggers.length;
						triggers[n].focus();
						if (active !== -1) open(n);
					}
				},
				on,
			);
		});
		box?.addEventListener(
			"pointerenter",
			() => window.clearTimeout(closeTimer),
			on,
		);
		box?.addEventListener("pointerleave", closeSoon, on);
		root.addEventListener(
			"keydown",
			(e) => {
				if (e.key === "Escape" && active !== -1) close(true);
			},
			on,
		);
		root.addEventListener(
			"focusout",
			(e) => {
				const next = e.relatedTarget as Node | null;
				if (active !== -1 && (!next || !root.contains(next))) close();
			},
			on,
		);
		document.addEventListener(
			"pointerdown",
			(e) => {
				if (active !== -1 && !root.contains(e.target as Node)) close();
			},
			on,
		);
		window.addEventListener("resize", () => active !== -1 && place(active), on);

		return () => {
			ac.abort();
			window.clearTimeout(closeTimer);
		};
	}, [ref]);
}
