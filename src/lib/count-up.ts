/**
 * Count-up shared by the home: every number inside a text ("3 a 1", "9 áreas", "4.9") climbs
 * from 0 to its value (ease-out cubic) while the words around it stay. Used by the global
 * `[data-countup]` script (src/components/CountUp.astro) and the Cloudy stats band.
 */

/** Duration of one count-up, in milliseconds. */
export const COUNT_DURATION = 1600;

const NUMBER = /\d+(?:[.,]\d+)?/g;

/** The text at progress `t` (0–1): each number scaled by `t`, same decimals and separator. */
export function countFrame(final: string, t: number): string {
	return final.replace(NUMBER, (digits) => {
		const sep = digits.includes(",") ? "," : ".";
		const normal = digits.replace(",", ".");
		const decimals = normal.split(".")[1]?.length ?? 0;
		return (Number(normal) * t).toFixed(decimals).replace(".", sep);
	});
}

/** Whether the text has a number to count. */
export function hasNumber(text: string): boolean {
	return /\d/.test(text);
}

/** Animates `element` from 0 to its current text. Returns a cancel function. */
export function countUp(element: HTMLElement): () => void {
	const final = element.textContent ?? "";
	if (!hasNumber(final)) return () => {};
	let frame = 0;
	const start = performance.now();
	const step = (now: number) => {
		const t = Math.min(1, (now - start) / COUNT_DURATION);
		const eased = 1 - (1 - t) ** 3;
		element.textContent = t < 1 ? countFrame(final, eased) : final;
		if (t < 1) frame = requestAnimationFrame(step);
	};
	element.textContent = countFrame(final, 0);
	frame = requestAnimationFrame(step);
	return () => {
		cancelAnimationFrame(frame);
		element.textContent = final;
	};
}

/** Runs `countUp` on each element the first time it scrolls into view. Returns a cleanup. */
export function observeCountUps(elements: Iterable<HTMLElement>): () => void {
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
		return () => {};
	const cancels: (() => void)[] = [];
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				observer.unobserve(entry.target);
				cancels.push(countUp(entry.target as HTMLElement));
			}
		},
		{ rootMargin: "0px 0px -12% 0px" },
	);
	for (const element of elements) observer.observe(element);
	return () => {
		observer.disconnect();
		for (const cancel of cancels) cancel();
	};
}
