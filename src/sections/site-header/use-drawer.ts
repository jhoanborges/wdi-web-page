import { type RefObject, useEffect } from "react";
import { setFlag } from "./flag";

/**
 * Mobile drawer (below 1024px) for the header that contains `ref`: the burger opens a sheet from
 * the right. Menus become accordion groups that open with a height animation (nested groups too).
 * The burger stays above the drawer and closes it; focus moves to the burger and Tab / Shift+Tab
 * loop inside the drawer. Escape, the backdrop and any link close it.
 *
 * Hooks in the markup: `[data-burger]` (with `data-label-open` / `data-label-close`), `[data-drawer]`,
 * `[data-sheet]`, `[data-backdrop]`, `[data-close]` and `[data-acc]` buttons (each controls the
 * `[data-acc-body]` named by its aria-controls). The markup styles the state this sets:
 * `data-drawer-open` and `data-drawer-closing` on the root, `data-open` on bodies, `aria-expanded`,
 * `inert` on the drawer.
 */

/** Everything a keyboard user can land on in the sheet. */
const FOCUSABLE = 'a[href], button:not([tabindex="-1"])';
/** From this width the desktop menu takes over and an open drawer closes. */
const DESKTOP_QUERY = "(min-width: 1024px)";
/** How long (ms) the drawer stays painted while it slides out (matches its CSS transition). */
const SLIDE_OUT_MS = 130;

export function useDrawer(ref: RefObject<HTMLElement | null>): void {
	useEffect(() => {
		const root = ref.current?.closest<HTMLElement>("[data-section]");
		if (!root) return;
		const burger = root.querySelector<HTMLButtonElement>("[data-burger]");
		const drawer = root.querySelector<HTMLElement>("[data-drawer]");
		const sheet = root.querySelector<HTMLElement>("[data-sheet]");
		if (!burger || !drawer || !sheet) return;
		const ac = new AbortController();
		const on = { signal: ac.signal };
		const reduce = () =>
			window.matchMedia("(prefers-reduced-motion: reduce)").matches;

		const isOpen = () => root.dataset.drawerOpen === "true";
		let hideTimer = 0;
		const setDrawer = (open: boolean) => {
			window.clearTimeout(hideTimer);
			if (!open && isOpen()) {
				// Keep the drawer painted while it slides out, then hide it.
				setFlag(root, "drawer-closing", true);
				hideTimer = window.setTimeout(
					() => setFlag(root, "drawer-closing", false),
					reduce() ? 0 : SLIDE_OUT_MS,
				);
			} else if (open) setFlag(root, "drawer-closing", false);
			setFlag(root, "drawer-open", open);
			burger.setAttribute("aria-expanded", String(open));
			burger.setAttribute(
				"aria-label",
				(open ? burger.dataset.labelClose : burger.dataset.labelOpen) ?? "",
			);
			if (open) drawer.removeAttribute("inert");
			else drawer.setAttribute("inert", "");
			document.documentElement.style.overflow = open ? "hidden" : "";
			burger.focus();
		};
		burger.addEventListener("click", () => setDrawer(!isOpen()), on);
		root
			.querySelector("[data-backdrop]")
			?.addEventListener("click", () => setDrawer(false), on);
		root
			.querySelector("[data-close]")
			?.addEventListener("click", () => setDrawer(false), on);
		sheet
			.querySelectorAll("a")
			.forEach((a) =>
				a.addEventListener("click", () => isOpen() && setDrawer(false), on),
			);

		// Focus loop: the burger plus every visible control in the sheet.
		document.addEventListener(
			"keydown",
			(e) => {
				if (!isOpen()) return;
				if (e.key === "Escape") {
					setDrawer(false);
					return;
				}
				if (e.key !== "Tab") return;
				const items = [
					burger,
					...sheet.querySelectorAll<HTMLElement>(FOCUSABLE),
				].filter((el) => el === burger || el.getClientRects().length > 0);
				const first = items[0];
				const last = items[items.length - 1];
				const current = document.activeElement as HTMLElement | null;
				if (!current || !items.includes(current)) {
					e.preventDefault();
					first.focus();
				} else if (e.shiftKey && current === first) {
					e.preventDefault();
					last.focus();
				} else if (!e.shiftKey && current === last) {
					e.preventDefault();
					first.focus();
				}
			},
			on,
		);
		window.matchMedia(DESKTOP_QUERY).addEventListener(
			"change",
			(m) => {
				if (m.matches && isOpen()) setDrawer(false);
			},
			on,
		);

		// Accordion groups with a height animation (nested groups too).
		sheet.querySelectorAll<HTMLButtonElement>("[data-acc]").forEach((b) => {
			const body = sheet.querySelector<HTMLElement>(
				`#${CSS.escape(b.getAttribute("aria-controls") ?? "")}`,
			);
			if (!body) return;
			b.addEventListener(
				"click",
				() => {
					const open = b.getAttribute("aria-expanded") !== "true";
					b.setAttribute("aria-expanded", String(open));
					const parent =
						body.parentElement?.closest<HTMLElement>("[data-acc-body]");
					if (parent) parent.style.height = "";
					if (reduce()) {
						setFlag(body, "open", open);
						body.style.height = "";
						return;
					}
					const done = () => {
						body.style.height = "";
					};
					if (open) {
						setFlag(body, "open", true);
						const target = body.scrollHeight;
						body.style.height = "0px";
						requestAnimationFrame(() => {
							requestAnimationFrame(() => {
								body.style.height = `${target}px`;
							});
						});
					} else {
						body.style.height = `${body.scrollHeight}px`;
						requestAnimationFrame(() => {
							requestAnimationFrame(() => {
								setFlag(body, "open", false);
								body.style.height = "0px";
							});
						});
					}
					body.addEventListener("transitionend", done, {
						once: true,
						signal: ac.signal,
					});
				},
				on,
			);
		});

		return () => {
			ac.abort();
			window.clearTimeout(hideTimer);
			if (isOpen()) document.documentElement.style.overflow = "";
		};
	}, [ref]);
}
