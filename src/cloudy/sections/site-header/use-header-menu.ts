import { type RefObject, useEffect } from "react";

/**
 * Behaviour of the site header, run once by HeaderMenu.tsx on its <header> root. The markup is
 * server-rendered; this hook only writes attributes, inline CSS variables, inline padding and focus.
 *
 * initDropdown: the one morphing desktop panel shared by the dropdown and the mega menu, plus
 *   keyboard support.
 * initDrawer: the mobile drawer (burger becomes the close button, focus loop, Escape,
 *   height-animated groups).
 *
 * State it writes (the utility classes react to it):
 *   [data-dd]        data-state="open" while a panel shows, data-animating while it morphs
 *   [data-bg]        --w / --h / --x (size and x offset of the panel box)
 *   [data-panel]     data-active on the shown panel, --from (slide start offset)
 *   [data-drawer], [data-backdrop]  data-state="open" while the drawer is in, hidden once it is out
 *   drawer groups    data-state="open", and inert while closed
 *   buttons          aria-expanded (and the burger's aria-label)
 */

/** Delay before a hovered panel closes, so the pointer can cross the gap to it. */
const CLOSE_DELAY_MS = 160;
/** How far panel content slides when the panel moves to another trigger. */
const SLIDE_DISTANCE_PX = 40;
/** Smallest gap kept between the panel and the window edge. */
const EDGE_GAP_PX = 16;
/** Matches the drawer's slide transition (0.4s); the drawer is hidden after it. */
const DRAWER_DURATION_MS = 400;
/** Space between the burger and the first drawer link. */
const DRAWER_TOP_GAP_PX = 24;
/** The desktop layout (the same 810px as the `min-[810px]:` classes); entering it closes the drawer. */
const DESKTOP_QUERY = "(min-width: 810px)";

function initDropdown(root: HTMLElement, reduce: boolean, signal: AbortSignal) {
	const on = { signal };
	const nav = root.querySelector<HTMLElement>("[data-nav]");
	const dd = root.querySelector<HTMLElement>("[data-dd]");
	const bg = root.querySelector<HTMLElement>("[data-bg]");
	if (!nav || !dd || !bg) return;
	const triggers = [
		...root.querySelectorAll<HTMLButtonElement>("[data-trigger]"),
	];
	const panels = new Map<string, HTMLElement>();
	root
		.querySelectorAll<HTMLElement>("[data-panel]")
		.forEach((p) => panels.set(p.dataset.panel ?? "", p));
	let current: string | null = null;
	let closeTimer = 0;
	let hoverOpened = false;
	const topItems = [...nav.querySelectorAll<HTMLElement>("[data-top-link]")];

	/** Size the shared panel and centre it under its trigger, kept 16px inside the viewport. */
	const place = (key: string) => {
		const trigger = triggers.find((t) => t.dataset.trigger === key);
		const panel = panels.get(key);
		if (!trigger || !panel) return;
		const vw = document.documentElement.clientWidth;
		const w = Math.min(panel.offsetWidth, vw - EDGE_GAP_PX * 2);
		const h = panel.offsetHeight;
		const navBox = nav.getBoundingClientRect();
		const tBox = trigger.getBoundingClientRect();
		const anchor = tBox.left + tBox.width / 2 - navBox.left - w / 2;
		const minX = EDGE_GAP_PX - navBox.left;
		const maxX = vw - EDGE_GAP_PX - navBox.left - w;
		const x = Math.max(minX, Math.min(anchor, maxX));
		bg.style.setProperty("--w", `${w}px`);
		bg.style.setProperty("--h", `${h}px`);
		bg.style.setProperty("--x", `${x}px`);
	};

	const open = (key: string) => {
		window.clearTimeout(closeTimer);
		if (current === key) return;
		const wasOpen = current !== null;
		const prev =
			current === null
				? -1
				: triggers.findIndex((t) => t.dataset.trigger === current);
		const next = triggers.findIndex((t) => t.dataset.trigger === key);
		const dir = prev < next ? 1 : -1;
		dd.toggleAttribute("data-animating", wasOpen && !reduce);
		panels.forEach((p, k) => {
			const active = k === key;
			p.style.setProperty(
				"--from",
				`${(active ? dir : -dir) * (reduce ? 0 : SLIDE_DISTANCE_PX)}px`,
			);
			p.toggleAttribute("data-active", active);
		});
		triggers.forEach((t) =>
			t.setAttribute("aria-expanded", String(t.dataset.trigger === key)),
		);
		place(key);
		dd.dataset.state = "open";
		current = key;
	};

	const close = () => {
		window.clearTimeout(closeTimer);
		delete dd.dataset.state;
		triggers.forEach((t) => t.setAttribute("aria-expanded", "false"));
		panels.forEach((p) => p.removeAttribute("data-active"));
		current = null;
		dd.removeAttribute("data-animating");
	};
	const scheduleClose = () => {
		window.clearTimeout(closeTimer);
		closeTimer = window.setTimeout(close, CLOSE_DELAY_MS);
	};

	/** Visible focusable items of a panel. */
	const panelItems = (panel?: HTMLElement) =>
		panel
			? [...panel.querySelectorAll<HTMLElement>("a[href], button")].filter(
					(el) => el.getClientRects().length > 0,
				)
			: [];
	const triggerOf = (key: string | null) =>
		triggers.find((x) => x.dataset.trigger === key);
	/** Move along the top-level items (Left/Right); keep a menu open when one was open. */
	const moveTop = (from: HTMLElement, step: number) => {
		const idx = topItems.indexOf(from);
		if (idx < 0) return;
		const next = topItems[(idx + step + topItems.length) % topItems.length];
		const wasOpen = current !== null;
		if (next.dataset.trigger !== undefined && wasOpen)
			open(next.dataset.trigger);
		else if (next.dataset.trigger === undefined) close();
		next.focus();
	};

	triggers.forEach((t) => {
		const key = t.dataset.trigger ?? "";
		t.addEventListener(
			"mouseenter",
			() => {
				if (current !== key) hoverOpened = true;
				open(key);
			},
			on,
		);
		t.addEventListener("mouseleave", scheduleClose, on);
		t.addEventListener(
			"click",
			() => {
				// A click right after hover keeps the menu open; otherwise it toggles.
				if (current === key && !hoverOpened) close();
				else open(key);
				hoverOpened = false;
			},
			on,
		);
		t.addEventListener(
			"keydown",
			(e) => {
				if (e.key === "ArrowDown" || e.key === "ArrowUp") {
					e.preventDefault();
					open(key);
					const items = panelItems(panels.get(key));
					(e.key === "ArrowDown" ? items[0] : items[items.length - 1])?.focus();
				} else if (e.key === "Escape") {
					close();
				} else if (e.key === "Tab" && !e.shiftKey && current === key) {
					// The panels sit after the trigger list in the DOM: Tab goes into the open panel first.
					const first = panelItems(panels.get(key))[0];
					if (first) {
						e.preventDefault();
						first.focus();
					}
				}
			},
			on,
		);
	});
	topItems.forEach((el) =>
		el.addEventListener(
			"keydown",
			(e) => {
				if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
					e.preventDefault();
					moveTop(el, e.key === "ArrowRight" ? 1 : -1);
				}
			},
			on,
		),
	);
	dd.addEventListener("mouseenter", () => window.clearTimeout(closeTimer), on);
	dd.addEventListener("mouseleave", scheduleClose, on);
	dd.addEventListener(
		"keydown",
		(e) => {
			if (!current) return;
			const panel = panels.get(current);
			const t = triggerOf(current);
			if (e.key === "Escape") {
				close();
				t?.focus();
				return;
			}
			if (!panel) return;
			const items = panelItems(panel);
			const active = document.activeElement as HTMLElement | null;
			const idx = active ? items.indexOf(active) : -1;
			if (e.key === "Tab" && t) {
				if (e.shiftKey && idx === 0) {
					e.preventDefault();
					t.focus();
				} else if (!e.shiftKey && idx === items.length - 1) {
					const next = topItems[topItems.indexOf(t) + 1];
					if (next) {
						e.preventDefault();
						close();
						next.focus();
					}
				}
				return;
			}
			if (e.key === "ArrowDown" || e.key === "ArrowUp") {
				e.preventDefault();
				if (e.key === "ArrowUp" && idx === 0) {
					t?.focus();
					return;
				}
				const step = e.key === "ArrowDown" ? 1 : -1;
				items[(idx + step + items.length) % items.length]?.focus();
			} else if (e.key === "Home" || e.key === "End") {
				e.preventDefault();
				(e.key === "Home" ? items[0] : items[items.length - 1])?.focus();
			} else if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && t) {
				// Left/Right inside a panel switches to the neighbouring top-level menu.
				e.preventDefault();
				moveTop(t, e.key === "ArrowRight" ? 1 : -1);
			}
		},
		on,
	);
	document.addEventListener(
		"keydown",
		(e) => {
			if (e.key !== "Escape" || current === null || e.defaultPrevented) return;
			const t = triggerOf(current);
			const focusInside = nav.contains(document.activeElement);
			close();
			if (focusInside) t?.focus();
		},
		on,
	);
	nav.addEventListener(
		"focusout",
		(e) => {
			const next = e.relatedTarget as Node | null;
			if (!next || !nav.contains(next)) close();
		},
		on,
	);
	// Following a link closes the panel: an in-page link (/#contact) keeps the page, so it must not stay open.
	dd.addEventListener(
		"click",
		(e) => {
			if ((e.target as Element).closest("a[href]")) close();
		},
		on,
	);
	window.addEventListener(
		"resize",
		() => {
			if (current) place(current);
		},
		on,
	);
	signal.addEventListener("abort", () => window.clearTimeout(closeTimer));
}

function initDrawer(root: HTMLElement, reduce: boolean, signal: AbortSignal) {
	const on = { signal };
	const drawer = root.querySelector<HTMLElement>("[data-drawer]");
	const backdrop = root.querySelector<HTMLElement>("[data-backdrop]");
	const burger = root.querySelector<HTMLButtonElement>("[data-burger]");
	if (!drawer || !burger || !backdrop) return;
	let hideTimer = 0;
	const frames: number[] = [];
	const isOpen = () => burger.getAttribute("aria-expanded") === "true";
	const focusables = () =>
		[...drawer.querySelectorAll<HTMLElement>("a[href], button")].filter(
			(el) => !el.closest("[inert]") && el.tabIndex !== -1,
		);

	const show = () => {
		window.clearTimeout(hideTimer);
		// Start the drawer's list below the burger row.
		drawer.style.paddingTop = `${Math.round(burger.getBoundingClientRect().bottom + DRAWER_TOP_GAP_PX)}px`;
		drawer.hidden = false;
		backdrop.hidden = false;
		burger.setAttribute("aria-expanded", "true");
		burger.setAttribute(
			"aria-label",
			burger.dataset.closeLabel ?? "Close menu",
		);
		burger.focus();
		frames.push(
			requestAnimationFrame(() =>
				frames.push(
					requestAnimationFrame(() => {
						drawer.dataset.state = "open";
						backdrop.dataset.state = "open";
					}),
				),
			),
		);
	};
	const hide = (returnFocus = true) => {
		burger.setAttribute("aria-expanded", "false");
		burger.setAttribute("aria-label", burger.dataset.openLabel ?? "Open menu");
		delete drawer.dataset.state;
		delete backdrop.dataset.state;
		const done = () => {
			drawer.hidden = true;
			backdrop.hidden = true;
		};
		if (reduce) done();
		else hideTimer = window.setTimeout(done, DRAWER_DURATION_MS);
		if (returnFocus) burger.focus();
	};

	burger.addEventListener("click", () => (isOpen() ? hide() : show()), on);
	backdrop.addEventListener("click", () => hide(), on);
	drawer
		.querySelector("[data-close]")
		?.addEventListener("click", () => hide(), on);
	// Following a link closes the drawer without pulling focus back to the burger, so an in-page
	// link (/#contact) scrolls to its target with the drawer out of the way.
	drawer.addEventListener(
		"click",
		(e) => {
			if ((e.target as Element).closest("a[href]")) hide(false);
		},
		on,
	);
	root.addEventListener(
		"keydown",
		(e) => {
			if (!isOpen()) return;
			if (e.key === "Escape") {
				e.preventDefault();
				hide();
				return;
			}
			if (e.key !== "Tab") return;
			const items = focusables();
			const first = items[0];
			const last = items[items.length - 1];
			const active = document.activeElement;
			const inside = active === burger || items.includes(active as HTMLElement);
			if (!inside) {
				e.preventDefault();
				burger.focus();
			} else if (!e.shiftKey && active === burger && first) {
				e.preventDefault();
				first.focus();
			} else if (e.shiftKey && active === burger && last) {
				e.preventDefault();
				last.focus();
			} else if (!e.shiftKey && active === last) {
				e.preventDefault();
				burger.focus();
			} else if (e.shiftKey && active === first) {
				e.preventDefault();
				burger.focus();
			}
		},
		on,
	);
	window.matchMedia(DESKTOP_QUERY).addEventListener(
		"change",
		(m) => {
			if (m.matches && isOpen()) hide(false);
		},
		on,
	);

	drawer.querySelectorAll<HTMLButtonElement>("[data-acc]").forEach((btn) => {
		const panel = drawer.querySelector<HTMLElement>(
			`#${btn.getAttribute("aria-controls")}`,
		);
		if (!panel) return;
		panel.inert = true;
		btn.addEventListener(
			"click",
			() => {
				const open = btn.getAttribute("aria-expanded") !== "true";
				btn.setAttribute("aria-expanded", String(open));
				if (open) panel.dataset.state = "open";
				else delete panel.dataset.state;
				panel.inert = !open;
			},
			on,
		);
	});

	signal.addEventListener("abort", () => {
		window.clearTimeout(hideTimer);
		frames.forEach((f) => cancelAnimationFrame(f));
	});
}

/**
 * Binds the desktop panel and the mobile drawer to the `<header>` that contains `ref` once it
 * mounts; the cleanup removes every listener and pending timer.
 */
export function useHeaderMenu(ref: RefObject<HTMLElement | null>): void {
	useEffect(() => {
		const root = ref.current?.closest<HTMLElement>("[data-section]");
		if (!root) return;
		const reduce = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		const controller = new AbortController();
		initDropdown(root, reduce, controller.signal);
		initDrawer(root, reduce, controller.signal);
		return () => controller.abort();
	}, [ref]);
}
