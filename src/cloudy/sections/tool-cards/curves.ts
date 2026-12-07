/**
 * Sample series for the line chart (x 0–255, y 0–115, y grows downwards) and a
 * helper that turns points into a smooth SVG path (Catmull-Rom to cubic Bézier).
 */
type Point = readonly [number, number];

export const series: { color: string; points: Point[] }[] = [
	{
		color: "var(--color-ink,#1c1817)",
		points: [
			[0, 96],
			[20, 86],
			[35, 86],
			[50, 60],
			[62, 57],
			[72, 61],
			[82, 40],
			[96, 32],
			[110, 36],
			[125, 31],
			[140, 20],
			[160, 12],
			[176, 10],
			[191, 16],
			[205, 36],
			[216, 45],
			[236, 42],
			[255, 37],
		],
	},
	{
		color: "var(--color-orange,#fb611f)",
		points: [
			[0, 96],
			[25, 90],
			[45, 88],
			[60, 84],
			[74, 70],
			[86, 58],
			[100, 55],
			[114, 60],
			[126, 71],
			[141, 74],
			[155, 69],
			[166, 52],
			[180, 46],
			[195, 51],
			[205, 68],
			[216, 72],
			[238, 70],
			[250, 68],
		],
	},
	{
		color: "var(--color-accent,#594ffe)",
		points: [
			[0, 96],
			[24, 104],
			[44, 100],
			[60, 80],
			[75, 72],
			[90, 70],
			[110, 80],
			[126, 86],
			[146, 90],
			[160, 88],
			[171, 79],
			[182, 63],
			[197, 57],
			[222, 60],
			[250, 65],
		],
	},
];

/** Smooth path through the points. */
export function smoothPath(points: readonly Point[]): string {
	const f = (n: number) => Number(n.toFixed(2));
	let d = `M${points[0][0]} ${points[0][1]}`;
	for (let i = 0; i < points.length - 1; i++) {
		const p0 = points[i - 1] ?? points[i];
		const p1 = points[i];
		const p2 = points[i + 1];
		const p3 = points[i + 2] ?? p2;
		const c1: Point = [
			p1[0] + (p2[0] - p0[0]) / 6,
			p1[1] + (p2[1] - p0[1]) / 6,
		];
		const c2: Point = [
			p2[0] - (p3[0] - p1[0]) / 6,
			p2[1] - (p3[1] - p1[1]) / 6,
		];
		d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${p2[0]} ${p2[1]}`;
	}
	return d;
}
