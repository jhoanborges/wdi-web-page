/**
 * Efectos interactivos de la home (los que necesitan JavaScript). Los estilos están en
 * src/styles/effects.css. Nada se mueve con movimiento reducido ni en navegadores automatizados
 * (capturas), así que el HTML del servidor se queda como está.
 *
 * - Titulares (h1/h2 de <main> y `[data-fx-heading]`): cada palabra sube desde detrás de una máscara, una tras otra,
 *   la primera vez que el título entra en pantalla (`data-fx-split`). El texto con énfasis
 *   Aurora y las cifras con count-up se mueven como una sola pieza, sin partirse.
 * - Botones negros (`.btn-lime` y `[data-fx-magnetic]`): siguen un poco al cursor (magnéticos).
 * - Tarjetas (`.fx-lift`): un foco de luz sigue al cursor (`--spot-x`/`--spot-y`).
 */

function motionAllowed(): boolean {
	return !(
		navigator.webdriver ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

/** Piezas que se mueven enteras: énfasis Aurora, cifras animadas y texto solo para lectores. */
const UNIT = ".aurora-text, [data-countup], [data-count]";

function makeWord(index: number): [HTMLSpanElement, HTMLSpanElement] {
	const outer = document.createElement("span");
	outer.className = "fx-word";
	const inner = document.createElement("span");
	inner.className = "fx-word-in";
	inner.style.setProperty("--w", String(index));
	outer.append(inner);
	return [outer, inner];
}

function splitInto(parent: Element, state: { i: number }): void {
	for (const node of [...parent.childNodes]) {
		if (node.nodeType === Node.TEXT_NODE) {
			const text = node.textContent ?? "";
			if (!text.trim()) continue;
			const fragment = document.createDocumentFragment();
			for (const part of text.split(/(\s+)/)) {
				if (!part) continue;
				if (/^\s+$/.test(part)) {
					fragment.append(part);
					continue;
				}
				const [outer, inner] = makeWord(state.i++);
				inner.textContent = part;
				fragment.append(outer);
			}
			node.replaceWith(fragment);
		} else if (node instanceof HTMLElement) {
			if (node.tagName === "BR" || node.classList.contains("sr-only")) continue;
			if (node.matches(UNIT)) {
				const [outer, inner] = makeWord(state.i++);
				node.replaceWith(outer);
				inner.append(node);
			} else {
				splitInto(node, state);
			}
		}
	}
}

function splitHeadings(): void {
	const headings = [
		...document.querySelectorAll<HTMLElement>(
			"main h1, main h2, main [data-fx-heading]",
		),
	].filter((heading) => !heading.closest("[aria-hidden='true']"));
	if (headings.length === 0) return;

	for (const heading of headings) {
		splitInto(heading, { i: 0 });
		heading.dataset.fxSplit = "hidden";
	}
	// Deja que el navegador pinte el estado oculto antes de observar, para que la entrada se vea.
	void document.body.offsetHeight;

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
				(entry.target as HTMLElement).dataset.fxSplit = "shown";
				observer.unobserve(entry.target);
			}
		},
		{ rootMargin: "0px 0px -10% 0px" },
	);
	for (const heading of headings) observer.observe(heading);
}

/** Desplazamiento máximo (px) de un botón magnético hacia el cursor. */
const MAGNET_PULL = 10;

function magnetic(): void {
	const buttons = document.querySelectorAll<HTMLElement>(
		"main .btn-lime, main [data-fx-magnetic]",
	);
	for (const button of buttons) {
		button.addEventListener("pointermove", (event) => {
			const rect = button.getBoundingClientRect();
			const x = (event.clientX - rect.left) / rect.width - 0.5;
			const y = (event.clientY - rect.top) / rect.height - 0.5;
			button.style.setProperty(
				"--fx-mx",
				`${(x * 2 * MAGNET_PULL).toFixed(1)}px`,
			);
			button.style.setProperty(
				"--fx-my",
				`${(y * 2 * MAGNET_PULL).toFixed(1)}px`,
			);
		});
		button.addEventListener("pointerleave", () => {
			button.style.removeProperty("--fx-mx");
			button.style.removeProperty("--fx-my");
		});
	}
}

function spotlight(): void {
	for (const card of document.querySelectorAll<HTMLElement>("main .fx-lift")) {
		card.addEventListener("pointermove", (event) => {
			const rect = card.getBoundingClientRect();
			card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
			card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
		});
	}
}

export function initEffects(): void {
	if (!motionAllowed()) return;
	splitHeadings();
	if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
		magnetic();
		spotlight();
	}
}
