import { type RefObject, useEffect } from "react";
import { observeCountUps } from "../../../lib/count-up";

/**
 * Count-up for the section that contains `ref`: every `[data-count]` element
 * holds its final value as server-rendered text. When it first comes into view
 * every number in it climbs from 0 to its value (ease-out; src/lib/count-up.ts),
 * keeping the words around it and the decimals. Screen readers read the sr-only final value next to it
 * (the counting element is aria-hidden). Does nothing when motion is reduced.
 */
export function useCountUp(ref: RefObject<HTMLElement | null>): void {
	useEffect(() => {
		const root = ref.current?.closest<HTMLElement>("[data-section]");
		if (!root) return;
		return observeCountUps(root.querySelectorAll<HTMLElement>("[data-count]"));
	}, [ref]);
}
