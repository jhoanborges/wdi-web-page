import { useRef } from "react";
import { useCountUp } from "./use-count-up";

/**
 * Runs the stats' count-up (see use-count-up.ts). It renders only a hidden
 * marker; the numbers stay server-rendered Astro markup.
 */
export default function CountUp() {
	const ref = useRef<HTMLSpanElement>(null);
	useCountUp(ref);
	return <span ref={ref} hidden data-count-anchor="" />;
}
