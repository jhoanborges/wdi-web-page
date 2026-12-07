/**
 * Núcleo de IA: un objeto de cerámica en tres placas que, al pasar el cursor (o tocarlo), se abre
 * en cinco capas (fuentes, contexto, IA, automatización y resultados) con una tarjeta y un
 * conector por capa. Órbitas con cuentas de vidrio, inclinación hacia el cursor y flotación.
 *
 * Adaptado del bloque "syntra" de Motion UI Kit (solo el visual del núcleo y su animación, sin
 * navbar ni hero), con la paleta de WDI: el naranja del original es el verde de la marca. Los
 * textos llegan por props desde src/content/home.ts. Estilos en ./ai-core.css.
 */

import {
	animate,
	domAnimation,
	LazyMotion,
	type MotionValue,
	m,
	useInView,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useTransform,
} from "motion/react";
import {
	type MouseEvent,
	type ReactElement,
	type ReactNode,
	type PointerEvent as ReactPointerEvent,
	type SVGProps,
	useEffect,
	useRef,
	useState,
	useSyncExternalStore,
} from "react";
import { siHubspot, siN8n, siWhatsapp } from "simple-icons";
import {
	Cable,
	ChartNoAxesColumnIncreasing,
	FilePen,
	MousePointer2,
	Workflow,
} from "../../components/icons";
import "./ai-core.css";

const cn = (...classes: (string | false | null | undefined)[]) =>
	classes.filter(Boolean).join(" ");

/* ---------- Paleta WDI (en lugar del naranja del original) ---------- */
/** Brillo de la junta, halos y conectores: verde WDI claro. */
const GLOW = "#5fb894";
/** Puntos sólidos, cuentas y número principal: verde WDI medio. */
const DOT = "#2f8f77";

/* ---------- Textos (props) ---------- */
export type AppName =
	| "WhatsApp"
	| "HubSpot"
	| "Salesforce"
	| "Google Drive"
	| "Notion"
	| "Google Sheets"
	| "Claude"
	| "OpenAI"
	| "Gemini"
	| "n8n"
	| "Slack"
	| "GitHub"
	| "Google Analytics";

export interface AiCoreStage {
	title: string;
	items: string[];
	apps: AppName[];
	icon?: "sources" | "context" | "automation" | "outcomes";
	side: "left" | "right";
	main?: boolean;
}

export interface AiCoreProps {
	/** Las cinco capas, de abajo hacia arriba. */
	stages: AiCoreStage[];
	/** Invitación bajo el núcleo, con mouse y en pantallas táctiles. */
	hint: string;
	hintTouch: string;
	/** Etiqueta de la capa principal (la de IA). */
	mainTag: string;
	/** Nombre accesible del botón que abre el núcleo y de la lista de capas. */
	coreLabel: string;
	listLabel: string;
	/** Prefijo para lectores de pantalla: "Funciona con …". */
	worksWith: string;
}

/* ---------- Geometría isométrica (compartida por todas las piezas) ---------- */
const ISO_X = 0.866;
const ISO_Y = 0.5;
const CX = 500;
const CY = 500;
const RING_FLATTEN = 0.57;
const RING_RX = [400, 530] as const;

type SlabType = { half: number; radius: number; top: number; depth: number };

const BASE: SlabType = { half: 168, radius: 40, top: 475, depth: 34 };
const SEAM_GAP = 9;
const MID: SlabType = {
	half: 151,
	radius: 36,
	top: BASE.top - SEAM_GAP - 28,
	depth: 28,
};
const CAP: SlabType = { half: 101, radius: 28, top: MID.top - 14, depth: 14 };

type Point = [number, number];

const round = (n: number) => Math.round(n * 100) / 100;

const project = (x: number, y: number, cx = CX, cy = CY): Point => [
	cx + (x - y) * ISO_X,
	cy + (x + y) * ISO_Y,
];

const footprint = (half: number, radius: number, steps = 14): Point[] => {
	const r = Math.min(radius, half);
	const c = half - r;
	const corners: [number, number, number][] = [
		[c, c, 0],
		[-c, c, 90],
		[-c, -c, 180],
		[c, -c, 270],
	];
	const pts: Point[] = [];
	for (const [ox, oy, start] of corners) {
		for (let i = 0; i <= steps; i++) {
			const a = ((start + (90 * i) / steps) * Math.PI) / 180;
			pts.push([ox + r * Math.cos(a), oy + r * Math.sin(a)]);
		}
	}
	return pts;
};

const toPath = (pts: Point[]) =>
	`M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`;

const topPath = (slab: SlabType, inset = 0, cx = CX, dy = 0) => {
	const half = slab.half - inset;
	const radius = Math.max(slab.radius - inset, 1);
	return toPath(
		footprint(half, radius).map(([x, y]) => project(x, y, cx, slab.top + dy)),
	);
};

const hull = (points: Point[]): Point[] => {
	const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
	const cross = (o: Point, a: Point, b: Point) =>
		(a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
	const build = (list: Point[]) => {
		const out: Point[] = [];
		for (const p of list) {
			while (
				out.length >= 2 &&
				cross(out[out.length - 2], out[out.length - 1], p) <= 0
			)
				out.pop();
			out.push(p);
		}
		out.pop();
		return out;
	};
	return [...build(pts), ...build([...pts].reverse())];
};

const bodyPath = (slab: SlabType, inset = 0) => {
	const half = slab.half - inset;
	const radius = Math.max(slab.radius - inset, 1);
	const outline = footprint(half, radius);
	const upper = outline.map(([x, y]) => project(x, y, CX, slab.top));
	const lower = outline.map(([x, y]) =>
		project(x, y, CX, slab.top + slab.depth),
	);
	return toPath(hull([...upper, ...lower]));
};

const facePoint = (
	slab: SlabType,
	side: "left" | "right",
	u: number,
	v: number,
): Point => {
	const { half, top, depth } = slab;
	if (side === "left") {
		const [x, y] = project(-half + 2 * half * u, half, CX, top);
		return [x, y + depth * v];
	}
	const [x, y] = project(half, half - 2 * half * u, CX, top);
	return [x, y + depth * v];
};

const FACE_MATRIX = {
	left: `${ISO_X} ${ISO_Y} 0 1`,
	right: `${ISO_X} ${-ISO_Y} 0 1`,
	top: `${ISO_X} ${ISO_Y} ${-ISO_X} ${ISO_Y}`,
};

const ringPoint = (rx: number, angleDeg: number): Point => {
	const a = (angleDeg * Math.PI) / 180;
	return [
		round(CX + rx * Math.cos(a)),
		round(CY + rx * RING_FLATTEN * Math.sin(a)),
	];
};

const ringPath = (rx: number) => {
	const ry = rx * RING_FLATTEN;
	return `M${CX + rx} ${CY}A${rx} ${ry} 0 1 1 ${CX - rx} ${CY}A${rx} ${ry} 0 1 1 ${CX + rx} ${CY}Z`;
};

/* ---------- Marca: cuatro hojas (inlay de la tapa) ---------- */
const LEAF =
	"M11 0H19A3 3 0 0 1 22 3V11A11 11 0 0 1 11 22H3A3 3 0 0 1 0 19V11A11 11 0 0 1 11 0Z";
const TURNS = [0, 90, 180, 270];

const Leaves = ({ fill, stroke }: { fill: string; stroke?: string }) => (
	<>
		{TURNS.map((turn) => (
			<path
				key={turn}
				d={LEAF}
				transform={`rotate(${turn}) translate(-25 -25)`}
				fill={fill}
				stroke={stroke}
				strokeWidth={stroke ? 0.6 : undefined}
			/>
		))}
	</>
);

/* ---------- Piezas del núcleo ---------- */
type FaceProps = {
	slab: SlabType;
	side: "left" | "right";
	u: number;
	v: number;
};

const FaceMark = ({
	slab,
	side,
	u,
	v,
	w,
	h,
	fill,
	glow,
}: FaceProps & { w: number; h: number; fill: string; glow?: boolean }) => {
	const [x, y] = facePoint(slab, side, u, v);
	return (
		<g
			transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) matrix(${FACE_MATRIX[side]} 0 0)`}
		>
			{glow && (
				<rect
					x={-w / 2 - 2}
					y={-h / 2 - 3}
					width={w + 4}
					height={h + 6}
					rx={h}
					fill={fill}
					filter="url(#n3-blur-sm)"
					opacity="0.75"
				/>
			)}
			<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} />
		</g>
	);
};

const PanelLine = ({
	slab,
	side,
	v,
	from = 0.14,
	to = 0.86,
}: {
	slab: SlabType;
	side: "left" | "right";
	v: number;
	from?: number;
	to?: number;
}) => {
	const [x1, y1] = facePoint(slab, side, from, v);
	const [x2, y2] = facePoint(slab, side, to, v);
	return (
		<line
			x1={x1}
			y1={y1}
			x2={x2}
			y2={y2}
			stroke="#A7A298"
			strokeWidth="0.9"
			opacity="0.55"
		/>
	);
};

const Fastener = ({ slab, x, y }: { slab: SlabType; x: number; y: number }) => {
	const [px, py] = project(x, y, CX, slab.top);
	return (
		<g
			transform={`translate(${px.toFixed(2)} ${py.toFixed(2)}) matrix(${FACE_MATRIX.top} 0 0)`}
		>
			<circle r="6.5" fill="url(#n3-hole)" stroke="#C9C5BB" strokeWidth="1" />
		</g>
	);
};

const SlabBody = ({ slab }: { slab: SlabType }) => (
	<g>
		<path d={bodyPath(slab)} fill="url(#n3-side)" />
		<path d={bodyPath(slab)} fill="url(#n3-side-shade)" />
		<path
			d={bodyPath(slab)}
			fill="none"
			stroke="#CFCBC1"
			strokeWidth="1"
			opacity="0.85"
		/>
	</g>
);

const SlabTop = ({ slab, groove }: { slab: SlabType; groove?: number }) => (
	<g>
		<path
			d={topPath(slab)}
			fill="url(#n3-bevel)"
			stroke="#D9D6D0"
			strokeWidth="1"
		/>
		<path
			d={topPath(slab, 4.5)}
			fill="url(#n3-top)"
			stroke="#fff"
			strokeWidth="1"
		/>
		{groove !== undefined && (
			<path
				d={topPath(slab, groove)}
				fill="none"
				stroke="#DAD6CE"
				strokeWidth="1.2"
			/>
		)}
	</g>
);

/** Lados de la marca extruida, de abajo hacia arriba: más oscuros donde toca la placa. */
const LOGO_SIDE = [
	"#0E3B44",
	"#124751",
	"#16535D",
	"#1A6069",
	"#1F6D74",
	"#247A7E",
];
const LOGO_SCALE = 1.42;

const CoreLogo = ({ x, y }: { x: number; y: number }) => {
	const plane = (lift: number) =>
		`translate(${x} ${y - lift}) matrix(${FACE_MATRIX.top} 0 0) scale(${LOGO_SCALE})`;
	const top = LOGO_SIDE.length;
	return (
		<g>
			<g
				transform={`${plane(0)} translate(2.4 2.4)`}
				opacity="0.22"
				filter="url(#n3-blur-sm)"
			>
				<Leaves fill="#4E5A56" />
			</g>
			{LOGO_SIDE.map((fill, k) => (
				<g key={fill} transform={plane(k)}>
					<Leaves fill={fill} />
				</g>
			))}
			<g transform={plane(top)}>
				<rect
					x="-27"
					y="-27"
					width="54"
					height="54"
					fill="url(#n3-logo-top)"
					clipPath="url(#n3-mark-clip)"
				/>
				<Leaves fill="none" stroke="#D4F0E3" />
			</g>
		</g>
	);
};

const CoreDefs = () => (
	<defs>
		<linearGradient id="n3-side" x1="0" y1="0" x2="1" y2="0">
			<stop offset="0" stopColor="#F3F1EB" />
			<stop offset="0.46" stopColor="#E9E6DF" />
			<stop offset="0.5" stopColor="#DAD6CD" />
			<stop offset="1" stopColor="#E3DFD7" />
		</linearGradient>
		<linearGradient id="n3-side-shade" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0.45" stopColor="#66726D" stopOpacity="0" />
			<stop offset="1" stopColor="#66726D" stopOpacity="0.16" />
		</linearGradient>
		<linearGradient id="n3-bevel" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stopColor="#FFFFFF" />
			<stop offset="1" stopColor="#E6E2DA" />
		</linearGradient>
		<linearGradient id="n3-top" x1="0.1" y1="0" x2="0.9" y2="1">
			<stop offset="0" stopColor="#FFFFFF" />
			<stop offset="1" stopColor="#F2EFE9" />
		</linearGradient>
		<linearGradient id="n3-inlay" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stopColor="#EFEBE4" />
			<stop offset="1" stopColor="#FFFFFF" />
		</linearGradient>
		<linearGradient id="n3-seam" x1="0" y1="0" x2="1" y2="0">
			<stop offset="0" stopColor="#A9E3CB" />
			<stop offset="0.5" stopColor={GLOW} />
			<stop offset="1" stopColor="#86D0B2" />
		</linearGradient>
		<linearGradient id="n3-slot" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#5F5A52" />
			<stop offset="1" stopColor="#8E897F" />
		</linearGradient>
		<linearGradient id="n3-logo-top" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stopColor="#9BDCC0" />
			<stop offset="0.55" stopColor={GLOW} />
			<stop offset="1" stopColor="#2F8F77" />
		</linearGradient>
		<clipPath id="n3-mark-clip">
			<Leaves fill="#000" />
		</clipPath>
		<radialGradient id="n3-hole" cx="0.5" cy="0.4" r="0.7">
			<stop offset="0" stopColor="#D9D5CC" />
			<stop offset="1" stopColor="#F3F1EB" />
		</radialGradient>
		<filter id="n3-blur-sm" x="-40%" y="-40%" width="180%" height="180%">
			<feGaussianBlur stdDeviation="3.5" />
		</filter>
		<filter id="n3-blur-glow" x="-40%" y="-40%" width="180%" height="180%">
			<feGaussianBlur stdDeviation="9" />
		</filter>
		<filter id="n3-blur-spill" x="-40%" y="-40%" width="180%" height="180%">
			<feGaussianBlur stdDeviation="18" />
		</filter>
	</defs>
);

const seamSlab: SlabType = {
	half: MID.half - 2,
	radius: MID.radius - 2,
	top: MID.top + MID.depth - 1,
	depth: SEAM_GAP + 1,
};

/** Marcas de la placa media (ranuras, luz lateral y tornillos), iguales en reposo y abierto. */
const MidDetails = () => (
	<>
		<PanelLine slab={MID} side="left" v={0.78} />
		<PanelLine slab={MID} side="right" v={0.78} />
		<FaceMark
			slab={MID}
			side="left"
			u={0.62}
			v={0.42}
			w={34}
			h={7.5}
			fill="url(#n3-slot)"
		/>
		<FaceMark
			slab={MID}
			side="left"
			u={0.34}
			v={0.42}
			w={5}
			h={5}
			fill="url(#n3-slot)"
		/>
		<FaceMark
			slab={MID}
			side="left"
			u={0.42}
			v={0.42}
			w={5}
			h={5}
			fill="url(#n3-slot)"
		/>
		<FaceMark
			slab={MID}
			side="right"
			u={0.44}
			v={0.42}
			w={5}
			h={5}
			fill="url(#n3-slot)"
		/>
		<FaceMark
			slab={MID}
			side="right"
			u={0.52}
			v={0.42}
			w={5}
			h={5}
			fill="url(#n3-slot)"
		/>
		<FaceMark
			slab={MID}
			side="right"
			u={0.68}
			v={0.42}
			w={22}
			h={4.5}
			fill="url(#n3-slot)"
		/>
		<g className="n3-seam-pulse">
			<FaceMark
				slab={MID}
				side="left"
				u={0.2}
				v={0.42}
				w={7}
				h={2.6}
				fill={GLOW}
				glow
			/>
		</g>
		<Fastener slab={MID} x={0} y={-MID.half + 28} />
		<Fastener slab={MID} x={-MID.half + 28} y={0} />
		<Fastener slab={MID} x={MID.half - 28} y={0} />
		<Fastener slab={MID} x={0} y={MID.half - 28} />
	</>
);

const BaseSlots = () => (
	<>
		<FaceMark
			slab={BASE}
			side="right"
			u={0.5}
			v={0.62}
			w={4.5}
			h={4.5}
			fill="url(#n3-slot)"
		/>
		<FaceMark
			slab={BASE}
			side="right"
			u={0.58}
			v={0.62}
			w={4.5}
			h={4.5}
			fill="url(#n3-slot)"
		/>
		<FaceMark
			slab={BASE}
			side="right"
			u={0.66}
			v={0.62}
			w={4.5}
			h={4.5}
			fill="url(#n3-slot)"
		/>
		<FaceMark
			slab={BASE}
			side="left"
			u={0.32}
			v={0.62}
			w={4.5}
			h={4.5}
			fill="url(#n3-slot)"
		/>
		<FaceMark
			slab={BASE}
			side="left"
			u={0.4}
			v={0.62}
			w={4.5}
			h={4.5}
			fill="url(#n3-slot)"
		/>
	</>
);

const SeamGlow = () => (
	<g className="n3-seam-pulse">
		<path
			d={topPath(MID, 4, CX, BASE.top - MID.top)}
			fill={GLOW}
			opacity="0.28"
			filter="url(#n3-blur-spill)"
		/>
		<path
			d={bodyPath(seamSlab)}
			fill={GLOW}
			opacity="0.6"
			filter="url(#n3-blur-glow)"
		/>
	</g>
);

const Inlay = ({ slab }: { slab: SlabType }) => (
	<>
		<path
			d={topPath(slab, 19)}
			fill="url(#n3-inlay)"
			stroke="#DDD9D1"
			strokeWidth="1.2"
		/>
		<path
			d={topPath(slab, 20.5)}
			fill="none"
			stroke="#fff"
			strokeWidth="1"
			opacity="0.9"
		/>
	</>
);

/** El núcleo en reposo: base, placa media con la junta de luz y la tapa con la marca. */
const CoreObject = (props: SVGProps<SVGSVGElement>) => (
	<svg viewBox="0 0 1000 1000" aria-hidden {...props}>
		<CoreDefs />
		<SlabBody slab={BASE} />
		<SlabTop slab={BASE} groove={10} />
		<PanelLine slab={BASE} side="left" v={0.3} />
		<PanelLine slab={BASE} side="right" v={0.3} />
		<BaseSlots />
		<SeamGlow />
		<path d={bodyPath(seamSlab)} fill="url(#n3-seam)" />
		<SlabBody slab={MID} />
		<SlabTop slab={MID} groove={11} />
		<MidDetails />
		<SlabBody slab={CAP} />
		<SlabTop slab={CAP} />
		<Inlay slab={CAP} />
		<CoreLogo x={CX} y={CAP.top} />
	</svg>
);

const CoreShadow = (props: SVGProps<SVGSVGElement>) => {
	const floor = { ...BASE, top: BASE.top + BASE.depth + 30 };
	return (
		<svg viewBox="0 0 1000 1000" aria-hidden {...props}>
			<defs>
				<filter id="n3-blur-lg" x="-30%" y="-30%" width="160%" height="160%">
					<feGaussianBlur stdDeviation="26" />
				</filter>
				<filter id="n3-blur-md" x="-30%" y="-30%" width="160%" height="160%">
					<feGaussianBlur stdDeviation="9" />
				</filter>
			</defs>
			<path
				d={topPath(floor, -14)}
				fill="#7A8580"
				opacity="0.2"
				filter="url(#n3-blur-lg)"
			/>
			<path
				d={topPath(floor, 6)}
				fill="#4D5753"
				opacity="0.22"
				filter="url(#n3-blur-md)"
			/>
		</svg>
	);
};

const NODES: [number, number][] = [
	[118, 132],
	[318, 82],
	[690, 96],
	[884, 188],
	[936, 470],
	[70, 512],
	[150, 858],
	[850, 846],
];

const DepthBackdrop = (props: SVGProps<SVGSVGElement>) => (
	<svg viewBox="0 0 1000 1000" aria-hidden {...props}>
		<defs>
			<linearGradient id="n3-glass" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0" stopColor="#fff" stopOpacity="0.7" />
				<stop offset="1" stopColor="#fff" stopOpacity="0.12" />
			</linearGradient>
		</defs>
		<g fill="url(#n3-glass)" stroke="#E3E0D9" strokeWidth="1" opacity="0.35">
			<rect
				width="290"
				height="250"
				rx="22"
				transform="matrix(0.866 -0.5 0 1 232 300)"
			/>
			<rect
				width="290"
				height="250"
				rx="22"
				transform="matrix(0.866 0.5 0 1 520 150)"
			/>
		</g>
		<g fill="#fff" stroke="#CFCBC1" strokeWidth="1">
			{NODES.map(([x, y], i) => (
				<circle
					key={`${x}-${y}`}
					cx={x}
					cy={y}
					r={i % 3 === 0 ? 4 : 3}
					opacity="0.85"
				/>
			))}
		</g>
	</svg>
);

const DOTS = Array.from({ length: 26 }, (_, i) => {
	const a = (i * 137.5 * Math.PI) / 180;
	const r = 160 + ((i * 53) % 340);
	return [
		round(CX + r * Math.cos(a) * 1.02),
		round(CY + r * Math.sin(a) * RING_FLATTEN * 1.6),
		0.8 + (i % 3) * 0.5,
	] as const;
});

const TechnicalBackdrop = (props: SVGProps<SVGSVGElement>) => (
	<svg viewBox="0 0 1000 1000" aria-hidden {...props}>
		<defs>
			<linearGradient id="n3-axis-v" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#C9C5BC" stopOpacity="0" />
				<stop offset="0.5" stopColor="#C9C5BC" stopOpacity="0.45" />
				<stop offset="1" stopColor="#C9C5BC" stopOpacity="0" />
			</linearGradient>
			<linearGradient id="n3-axis-h" x1="0" y1="0" x2="1" y2="0">
				<stop offset="0" stopColor="#C9C5BC" stopOpacity="0" />
				<stop offset="0.5" stopColor="#C9C5BC" stopOpacity="0.7" />
				<stop offset="1" stopColor="#C9C5BC" stopOpacity="0" />
			</linearGradient>
		</defs>
		<rect x={CX - 0.5} y="110" width="1" height="780" fill="url(#n3-axis-v)" />
		<rect x="70" y={CY - 0.5} width="860" height="1" fill="url(#n3-axis-h)" />
		<g fill="#C9C5BC">
			{DOTS.map(([x, y, r], i) => (
				<circle
					key={`${x}-${y}`}
					cx={x}
					cy={y}
					r={r}
					opacity={0.35 + (i % 4) * 0.12}
				/>
			))}
		</g>
	</svg>
);

const OrbitalSystem = (props: SVGProps<SVGSVGElement>) => (
	<svg viewBox="0 0 1000 1000" aria-hidden {...props}>
		<g fill="none" stroke="#D9D6D0" strokeWidth="1">
			<ellipse
				cx={CX}
				cy={CY}
				rx={RING_RX[0]}
				ry={RING_RX[0] * RING_FLATTEN}
				opacity="0.8"
			/>
			<ellipse
				cx={CX}
				cy={CY}
				rx={RING_RX[1]}
				ry={RING_RX[1] * RING_FLATTEN}
				opacity="0.65"
			/>
		</g>
	</svg>
);

/* ---------- Cuentas de vidrio en las órbitas ---------- */
const ORBIT_SECONDS = [70, 95];
const BEADS: { ring: 0 | 1; angle: number; size: number }[] = [
	{ ring: 0, angle: 20, size: 7 },
	{ ring: 0, angle: 110, size: 5.5 },
	{ ring: 0, angle: 200, size: 8 },
	{ ring: 0, angle: 290, size: 6 },
	{ ring: 1, angle: 60, size: 6 },
	{ ring: 1, angle: 132, size: 8 },
	{ ring: 1, angle: 204, size: 5.5 },
	{ ring: 1, angle: 276, size: 7 },
	{ ring: 1, angle: 348, size: 6.5 },
];

const Crystal = ({ size }: { size: number }) => (
	<g filter="url(#n3-crystal-shadow)">
		<circle r={size * 1.55} fill="url(#n3-crystal-halo)" />
		<circle r={size} fill="url(#n3-crystal-body)" />
		<circle r={size} fill="url(#n3-crystal-refract)" />
		<circle
			r={size - 0.5}
			fill="none"
			stroke="url(#n3-crystal-rim)"
			strokeWidth="1"
		/>
		<ellipse
			cx={-size * 0.32}
			cy={-size * 0.4}
			rx={size * 0.36}
			ry={size * 0.2}
			transform={`rotate(-30 ${-size * 0.32} ${-size * 0.4})`}
			fill="#FFFFFF"
			opacity="0.95"
		/>
	</g>
);

type ParticlesProps = SVGProps<SVGSVGElement> & {
	half: "back" | "front";
	animate: boolean;
	paused?: boolean;
};

/** Dibujadas dos veces (detrás y delante del núcleo), para que pasen por detrás del objeto. */
const Particles = ({
	half,
	animate: run,
	paused = false,
	...props
}: ParticlesProps) => {
	const ref = useRef<SVGSVGElement>(null);
	const clipId = `n3-clip-${half}`;

	useEffect(() => {
		const svg = ref.current;
		if (!svg) return;
		if (paused) svg.pauseAnimations();
		else svg.unpauseAnimations();
	}, [paused]);

	return (
		<svg ref={ref} viewBox="0 0 1000 1000" aria-hidden {...props}>
			<defs>
				<clipPath id={clipId}>
					{half === "back" ? (
						<rect x="-200" y="-200" width="1400" height={CY + 200} />
					) : (
						<rect x="-200" y={CY} width="1400" height="700" />
					)}
				</clipPath>
				<linearGradient
					id="n3-crystal-body"
					x1="0.15"
					y1="0.1"
					x2="0.85"
					y2="0.95"
				>
					<stop offset="0" stopColor="#E3F6EE" stopOpacity="0.9" />
					<stop offset="0.5" stopColor="#8FD4B6" stopOpacity="0.88" />
					<stop offset="1" stopColor={DOT} stopOpacity="0.95" />
				</linearGradient>
				<radialGradient id="n3-crystal-refract" cx="0.6" cy="0.78" r="0.45">
					<stop offset="0" stopColor="#F0FBF6" stopOpacity="0.85" />
					<stop offset="1" stopColor="#F0FBF6" stopOpacity="0" />
				</radialGradient>
				<linearGradient id="n3-crystal-rim" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
					<stop offset="1" stopColor="#1F6B5A" stopOpacity="0.55" />
				</linearGradient>
				<radialGradient id="n3-crystal-halo" cx="0.5" cy="0.5" r="0.5">
					<stop offset="0.5" stopColor={GLOW} stopOpacity="0.14" />
					<stop offset="1" stopColor={GLOW} stopOpacity="0" />
				</radialGradient>
				<filter
					id="n3-crystal-shadow"
					x="-80%"
					y="-80%"
					width="260%"
					height="260%"
				>
					<feDropShadow
						dx="0"
						dy="2.5"
						stdDeviation="2.5"
						floodColor="#1F5C4C"
						floodOpacity="0.25"
					/>
				</filter>
			</defs>
			<g clipPath={`url(#${clipId})`}>
				{BEADS.map((node) => {
					const rx = RING_RX[node.ring];
					const [x, y] = ringPoint(rx, node.angle);
					const dur = ORBIT_SECONDS[node.ring];
					const reverse = node.ring === 1;
					const start = node.angle / 360;
					const begin = -dur * (reverse ? 1 - start : start);
					return (
						<g
							key={`${node.ring}-${node.angle}`}
							transform={
								run ? undefined : `translate(${x.toFixed(1)} ${y.toFixed(1)})`
							}
						>
							<Crystal size={node.size} />
							{run && (
								<animateMotion
									dur={`${dur}s`}
									begin={`${begin}s`}
									repeatCount="indefinite"
									path={ringPath(rx)}
									{...(reverse && {
										keyPoints: "1;0",
										keyTimes: "0;1",
										calcMode: "linear",
									})}
								/>
							)}
						</g>
					);
				})}
			</g>
		</svg>
	);
};

/* ---------- Vista abierta: cinco placas, una por capa ---------- */
const EXPLODE = {
	spring: { stiffness: 105, damping: 25, mass: 1 },
	gap: 94,
	aiLift: 12,
	topPlateY: 230,
	stagger: 0.05,
	scales: [0.63, 0.62, 0.7, 1.07, 1.06],
};

const STAGE_CARDS = {
	left: { edge: -2, width: 31 },
	right: { edge: 0, width: 29 },
	restInset: 10,
	outward: 2,
	beadSeconds: 1.6,
};

const ARTBOARD = 1000;
const TILT_DEGREES = 3.5;
const RING_PARALLAX = 12;
const BACKDROP_PARALLAX = 5;
const ORBIT_OPEN_OPACITY = 0.15;

const PLATE_SLABS: SlabType[] = [
	{ ...BASE, top: BASE.top + 17, depth: 17 },
	{ ...BASE, top: BASE.top, depth: 17 },
	MID,
	{ ...CAP, top: CAP.top + 7, depth: 7 },
	{ ...CAP, top: CAP.top, depth: 7 },
];
const AI_PLATE = 2;

const TARGET_TOPS = PLATE_SLABS.map(
	(_, i) =>
		EXPLODE.topPlateY +
		(PLATE_SLABS.length - 1 - i) * EXPLODE.gap -
		(i === AI_PLATE ? EXPLODE.aiLift : 0),
);
const TRAVEL = PLATE_SLABS.map((slab, i) => TARGET_TOPS[i] - slab.top);

const clamp = (v: number) => Math.min(1, Math.max(0, v));

const plateProgress = (i: number, p: number) => {
	const delay = Math.abs(i - AI_PLATE) * EXPLODE.stagger;
	return clamp((p - delay) / (1 - delay));
};
const plateY = (i: number, p: number) => TRAVEL[i] * plateProgress(i, p);
const plateScale = (i: number, p: number) =>
	1 + (EXPLODE.scales[i] - 1) * plateProgress(i, p);

const tipOffset = (i: number) => {
	const { half, radius } = PLATE_SLABS[i];
	return 0.866 * (2 * half - 0.586 * radius) * EXPLODE.scales[i];
};
const tipX = (i: number, side: "left" | "right") =>
	CX + (side === "right" ? 1 : -1) * tipOffset(i);
const cornerY = (i: number) => TARGET_TOPS[i] + PLATE_SLABS[i].depth / 2;

const SKIRT = [0, 4, 0, 10, 10];

const Plate = ({
	index,
	progress,
	children,
}: {
	index: number;
	progress: MotionValue<number>;
	children: ReactNode;
}) => {
	const y = useTransform(progress, (v) => plateY(index, v));
	const scale = useTransform(progress, (v) => plateScale(index, v));
	const apart = useTransform(progress, (v) => plateProgress(index, v));
	const shadow = useTransform(apart, (v) => v * 0.16);
	const slab = PLATE_SLABS[index];
	const skirt = SKIRT[index];
	return (
		<m.g style={{ y, scale }}>
			{index > 0 && (
				<m.path
					d={topPath(slab, -6, CX, slab.depth + 34)}
					fill="#56625D"
					filter="url(#n3-blur-spill)"
					style={{ opacity: shadow }}
				/>
			)}
			{skirt > 0 && (
				<m.g style={{ opacity: apart }}>
					<SlabBody
						slab={{ ...slab, top: slab.top + slab.depth - 1, depth: skirt + 1 }}
					/>
				</m.g>
			)}
			{children}
		</m.g>
	);
};

/** Número de la capa grabado en la cara superior de su placa. */
const PlateNumber = ({
	slab,
	n,
	main = false,
}: {
	slab: SlabType;
	n: number;
	main?: boolean;
}) => {
	const k = slab.half * 0.56;
	const [x, y] = project(k, k, CX, slab.top);
	const plane = `matrix(${FACE_MATRIX.top} 0 0) rotate(-45)`;
	const label = String(n).padStart(2, "0");
	const text = {
		textAnchor: "middle" as const,
		dominantBaseline: "central" as const,
		fontSize: 25,
		fontWeight: 500,
		letterSpacing: 2.5,
	};
	return (
		<g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`} aria-hidden>
			<text
				{...text}
				transform={`translate(0 0.9) ${plane}`}
				fill="#FFFFFF"
				opacity="0.95"
			>
				{label}
			</text>
			<text {...text} transform={plane} fill={main ? DOT : "#CBC6BC"}>
				{label}
			</text>
		</g>
	);
};

const AiEmphasis = ({ progress }: { progress: MotionValue<number> }) => {
	const on = useTransform(progress, (v) => clamp((v - 0.5) / 0.4));
	const rim = useTransform(on, (v) => v * 0.9);
	const halo = useTransform(on, (v) => v * 0.55);
	const spill = useTransform(halo, (v) => v * 0.35);
	return (
		<g transform={`translate(${CX} ${MID.top}) matrix(${FACE_MATRIX.top} 0 0)`}>
			<m.circle
				r="86"
				fill={GLOW}
				filter="url(#n3-blur-spill)"
				style={{ opacity: spill }}
			/>
			<m.circle
				r="56"
				fill="none"
				stroke={DOT}
				strokeWidth="1.4"
				style={{ opacity: rim }}
			/>
			<m.circle
				r="38"
				fill="none"
				stroke={DOT}
				strokeWidth="1"
				strokeDasharray="3 6"
				style={{ opacity: halo }}
			/>
			<m.circle r="9" fill={DOT} style={{ opacity: rim }} />
		</g>
	);
};

const ExplodedCore = ({
	progress,
	...props
}: SVGProps<SVGSVGElement> & { progress: MotionValue<number> }) => {
	const strongGlow = useTransform(
		progress,
		(v) => clamp((v - 0.4) / 0.5) * 0.6,
	);
	return (
		<svg viewBox="0 0 1000 1000" aria-hidden {...props}>
			<CoreDefs />
			<Plate index={0} progress={progress}>
				<SlabBody slab={PLATE_SLABS[0]} />
				<SlabTop slab={PLATE_SLABS[0]} groove={10} />
				<PlateNumber slab={PLATE_SLABS[0]} n={1} />
				<BaseSlots />
			</Plate>
			<Plate index={1} progress={progress}>
				<SlabBody slab={PLATE_SLABS[1]} />
				<SlabTop slab={PLATE_SLABS[1]} groove={10} />
				<PlateNumber slab={PLATE_SLABS[1]} n={2} />
				<PanelLine slab={BASE} side="left" v={0.3} />
				<PanelLine slab={BASE} side="right" v={0.3} />
			</Plate>
			<Plate index={AI_PLATE} progress={progress}>
				<SeamGlow />
				<m.path
					d={bodyPath(seamSlab)}
					fill={GLOW}
					filter="url(#n3-blur-glow)"
					style={{ opacity: strongGlow }}
				/>
				<path d={bodyPath(seamSlab)} fill="url(#n3-seam)" />
				<SlabBody slab={MID} />
				<SlabTop slab={MID} groove={11} />
				<PlateNumber slab={MID} n={3} main />
				<MidDetails />
				<AiEmphasis progress={progress} />
			</Plate>
			<Plate index={3} progress={progress}>
				<SlabBody slab={PLATE_SLABS[3]} />
				<SlabTop slab={PLATE_SLABS[3]} />
				<Inlay slab={PLATE_SLABS[3]} />
				<PlateNumber slab={PLATE_SLABS[3]} n={4} />
			</Plate>
			<Plate index={4} progress={progress}>
				<SlabBody slab={PLATE_SLABS[4]} />
				<SlabTop slab={PLATE_SLABS[4]} />
				<Inlay slab={CAP} />
				<CoreLogo x={CX} y={CAP.top} />
			</Plate>
		</svg>
	);
};

/* ---------- Logos de las apps de cada capa ---------- */
type Logo = (props: SVGProps<SVGSVGElement>) => ReactElement;

const simpleIcon =
	(icon: { hex: string; path: string }): Logo =>
	(props) => (
		<svg viewBox="0 0 24 24" aria-hidden {...props}>
			<path fill={`#${icon.hex}`} d={icon.path} />
		</svg>
	);

const SlackLogo: Logo = (props) => (
	<svg viewBox="0 0 256 256" aria-hidden {...props}>
		<path
			fill="#e01e5a"
			d="M53.841 161.32c0 14.832-11.987 26.82-26.819 26.82S.203 176.152.203 161.32c0-14.831 11.987-26.818 26.82-26.818H53.84zm13.41 0c0-14.831 11.987-26.818 26.819-26.818s26.819 11.987 26.819 26.819v67.047c0 14.832-11.987 26.82-26.82 26.82c-14.83 0-26.818-11.988-26.818-26.82z"
		/>
		<path
			fill="#36c5f0"
			d="M94.07 53.638c-14.832 0-26.82-11.987-26.82-26.819S79.239 0 94.07 0s26.819 11.987 26.819 26.819v26.82zm0 13.613c14.832 0 26.819 11.987 26.819 26.819s-11.987 26.819-26.82 26.819H26.82C11.987 120.889 0 108.902 0 94.069c0-14.83 11.987-26.818 26.819-26.818z"
		/>
		<path
			fill="#2eb67d"
			d="M201.55 94.07c0-14.832 11.987-26.82 26.818-26.82s26.82 11.988 26.82 26.82s-11.988 26.819-26.82 26.819H201.55zm-13.41 0c0 14.832-11.988 26.819-26.82 26.819c-14.831 0-26.818-11.987-26.818-26.82V26.82C134.502 11.987 146.489 0 161.32 0s26.819 11.987 26.819 26.819z"
		/>
		<path
			fill="#ecb22e"
			d="M161.32 201.55c14.832 0 26.82 11.987 26.82 26.818s-11.988 26.82-26.82 26.82c-14.831 0-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831 0-26.818-11.988-26.818-26.82c0-14.831 11.987-26.818 26.819-26.818h67.25c14.832 0 26.82 11.987 26.82 26.819s-11.988 26.819-26.82 26.819z"
		/>
	</svg>
);

const GithubLogo: Logo = (props) => (
	<svg viewBox="0 0 24 24" aria-hidden {...props}>
		<path
			fill="#161614"
			d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.82-.26.82-.57v-2.04c-3.34.72-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.6-2.67-.31-5.47-1.34-5.47-5.94 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .3"
		/>
	</svg>
);

const SalesforceLogo: Logo = (props) => (
	<svg viewBox="0 0 256 180" aria-hidden {...props}>
		<path
			fill="#00a1e0"
			d="M106.553 19.651c8.248-8.594 19.731-13.924 32.43-13.924c16.883 0 31.612 9.414 39.455 23.389a54.5 54.5 0 0 1 22.3-4.74c30.449 0 55.134 24.9 55.134 55.615c0 30.719-24.685 55.62-55.134 55.62a54.7 54.7 0 0 1-10.86-1.083c-6.908 12.321-20.07 20.645-35.178 20.645a40.1 40.1 0 0 1-17.632-4.058c-7.002 16.47-23.316 28.019-42.33 28.019c-19.8 0-36.674-12.529-43.152-30.1c-2.83.602-5.763.915-8.772.915c-23.574 0-42.686-19.308-42.686-43.13a43.2 43.2 0 0 1 21.345-37.36a49.4 49.4 0 0 1-4.088-19.727C17.385 22.336 39.626.128 67.06.128c16.106 0 30.42 7.658 39.494 19.523"
		/>
	</svg>
);

const OpenaiLogo: Logo = (props) => (
	<svg viewBox="0 0 256 260" aria-hidden {...props}>
		<path d="M239.184 106.203a64.72 64.72 0 0 0-5.576-53.103C219.452 28.459 191 15.784 163.213 21.74A65.586 65.586 0 0 0 52.096 45.22a64.72 64.72 0 0 0-43.23 31.36c-14.31 24.602-11.061 55.634 8.033 76.74a64.67 64.67 0 0 0 5.525 53.102c14.174 24.65 42.644 37.324 70.446 31.36a64.72 64.72 0 0 0 48.754 21.744c28.481.025 53.714-18.361 62.414-45.481a64.77 64.77 0 0 0 43.229-31.36c14.137-24.558 10.875-55.423-8.083-76.483m-97.56 136.338a48.4 48.4 0 0 1-31.105-11.255l1.535-.87l51.67-29.825a8.6 8.6 0 0 0 4.247-7.367v-72.85l21.845 12.636c.218.111.37.32.409.563v60.367c-.056 26.818-21.783 48.545-48.601 48.601M37.158 197.93a48.35 48.35 0 0 1-5.781-32.589l1.534.921l51.722 29.826a8.34 8.34 0 0 0 8.441 0l63.181-36.425v25.221a.87.87 0 0 1-.358.665l-52.335 30.184c-23.257 13.398-52.97 5.431-66.404-17.803M23.549 85.38a48.5 48.5 0 0 1 25.58-21.333v61.39a8.29 8.29 0 0 0 4.195 7.316l62.874 36.272l-21.845 12.636a.82.82 0 0 1-.767 0L41.353 151.53c-23.211-13.454-31.171-43.144-17.804-66.405zm179.466 41.695l-63.08-36.63L161.73 77.86a.82.82 0 0 1 .768 0l52.233 30.184a48.6 48.6 0 0 1-7.316 87.635v-61.391a8.54 8.54 0 0 0-4.4-7.213m21.742-32.69l-1.535-.922l-51.619-30.081a8.39 8.39 0 0 0-8.492 0L99.98 99.808V74.587a.72.72 0 0 1 .307-.665l52.233-30.133a48.652 48.652 0 0 1 72.236 50.391zM88.061 139.097l-21.845-12.585a.87.87 0 0 1-.41-.614V65.685a48.652 48.652 0 0 1 79.757-37.346l-1.535.87l-51.67 29.825a8.6 8.6 0 0 0-4.246 7.367zm11.868-25.58L128.067 97.3l28.188 16.218v32.434l-28.086 16.218l-28.188-16.218z" />
	</svg>
);

const GeminiLogo: Logo = (props) => (
	<svg viewBox="0 0 16 16" aria-hidden {...props}>
		<path
			fill="#448aff"
			d="M15 8.014A7.457 7.457 0 0 0 8.014 15h-.028A7.456 7.456 0 0 0 1 8.014v-.028A7.456 7.456 0 0 0 7.986 1h.028A7.457 7.457 0 0 0 15 7.986z"
		/>
	</svg>
);

const ClaudeLogo: Logo = (props) => (
	<svg viewBox="0 0 256 257" aria-hidden {...props}>
		<path
			fill="#d97757"
			d="m50.228 170.321l50.357-28.257l.843-2.463l-.843-1.361h-2.462l-8.426-.518l-28.775-.778l-24.952-1.037l-24.175-1.296l-6.092-1.297L0 125.796l.583-3.759l5.12-3.434l7.324.648l16.202 1.101l24.304 1.685l17.629 1.037l26.118 2.722h4.148l.583-1.685l-1.426-1.037l-1.101-1.037l-25.147-17.045l-27.22-18.017l-14.258-10.37l-7.713-5.25l-3.888-4.925l-1.685-10.758l7-7.713l9.397.649l2.398.648l9.527 7.323l20.35 15.75L94.817 91.9l3.889 3.24l1.555-1.102l.195-.777l-1.75-2.917l-14.453-26.118l-15.425-26.572l-6.87-11.018l-1.814-6.61c-.648-2.723-1.102-4.991-1.102-7.778l7.972-10.823L71.42 0l10.63 1.426l4.472 3.888l6.61 15.101l10.694 23.786l16.591 32.34l4.861 9.592l2.592 8.879l.973 2.722h1.685v-1.556l1.36-18.211l2.528-22.36l2.463-28.776l.843-8.1l4.018-9.722l7.971-5.25l6.222 2.981l5.12 7.324l-.713 4.73l-3.046 19.768l-5.962 30.98l-3.889 20.739h2.268l2.593-2.593l10.499-13.934l17.628-22.036l7.778-8.749l9.073-9.657l5.833-4.601h11.018l8.1 12.055l-3.628 12.443l-11.342 14.388l-9.398 12.184l-13.48 18.147l-8.426 14.518l.778 1.166l2.01-.194l30.46-6.481l16.462-2.982l19.637-3.37l8.88 4.148l.971 4.213l-3.5 8.62l-20.998 5.184l-24.628 4.926l-36.682 8.685l-.454.324l.519.648l16.526 1.555l7.065.389h17.304l32.21 2.398l8.426 5.574l5.055 6.805l-.843 5.184l-12.962 6.611l-17.498-4.148l-40.83-9.721l-14-3.5h-1.944v1.167l11.666 11.406l21.387 19.314l26.767 24.887l1.36 6.157l-3.434 4.86l-3.63-.518l-23.526-17.693l-9.073-7.972l-20.545-17.304h-1.36v1.814l4.73 6.935l25.017 37.59l1.296 11.536l-1.814 3.76l-6.481 2.268l-7.13-1.297l-14.647-20.544l-15.1-23.138l-12.185-20.739l-1.49.843l-7.194 77.448l-3.37 3.953l-7.778 2.981l-6.48-4.925l-3.436-7.972l3.435-15.749l4.148-20.544l3.37-16.333l3.046-20.285l1.815-6.74l-.13-.454l-1.49.194l-15.295 20.999l-23.267 31.433l-18.406 19.702l-4.407 1.75l-7.648-3.954l.713-7.064l4.277-6.286l25.47-32.405l15.36-20.092l9.917-11.6l-.065-1.686h-.583L44.07 198.125l-12.055 1.555l-5.185-4.86l.648-7.972l2.463-2.593l20.35-13.999z"
		/>
	</svg>
);

const NotionLogo: Logo = (props) => (
	<svg viewBox="0 0 256 268" aria-hidden {...props}>
		<path
			fill="#fff"
			d="M16.092 11.538L164.09.608c18.179-1.56 22.85-.508 34.28 7.801l47.243 33.282C253.406 47.414 256 48.975 256 55.207v182.527c0 11.439-4.155 18.205-18.696 19.24L65.44 267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826 213.814C2.586 205.487 0 199.254 0 191.97V29.726c0-9.352 4.155-17.153 16.092-18.188"
		/>
		<path d="M164.09.608L16.092 11.538C4.155 12.573 0 20.374 0 29.726v162.245c0 7.284 2.585 13.516 8.826 21.843l34.789 45.237c5.715 7.284 10.912 8.844 21.825 8.327l171.864-10.404c14.532-1.035 18.696-7.801 18.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37 8.409C186.94.1 182.27-.952 164.09.608M69.327 52.22c-14.033.945-17.216 1.159-25.186-5.323L23.876 30.778c-2.06-2.086-1.026-4.69 4.163-5.207l142.274-10.395c11.947-1.043 18.17 3.12 22.842 6.758l24.401 17.68c1.043.525 3.638 3.637.517 3.637L71.146 52.095zm-16.36 183.954V81.222c0-6.767 2.077-9.887 8.3-10.413L230.02 60.93c5.724-.517 8.31 3.12 8.31 9.879v153.917c0 6.767-1.044 12.49-10.387 13.008l-161.487 9.361c-9.343.517-13.489-2.594-13.489-10.921M212.377 89.53c1.034 4.681 0 9.362-4.681 9.897l-7.783 1.542v114.404c-6.758 3.637-12.981 5.715-18.18 5.715c-8.308 0-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1 3.646s0 9.362-12.989 9.362l-35.814 2.077c-1.043-2.086 0-7.284 3.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68 1.55-11.439 8.826-11.965l38.426-2.585l52.958 81.113v-71.76l-13.498-1.552c-1.043-5.733 3.111-9.896 8.3-10.404z" />
	</svg>
);

const GoogleDriveLogo: Logo = (props) => (
	<svg viewBox="0 0 87.3 78" aria-hidden {...props}>
		<path
			fill="#0066da"
			d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3L27.5 53H0c0 1.55.4 3.1 1.2 4.5z"
		/>
		<path
			fill="#00ac47"
			d="M43.65 25 29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44A9.06 9.06 0 0 0 0 53h27.5z"
		/>
		<path
			fill="#ea4335"
			d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.85 11.5z"
		/>
		<path
			fill="#00832d"
			d="M43.65 25 57.4 1.2C56.05.4 54.5 0 52.9 0H34.4c-1.6 0-3.15.45-4.5 1.2z"
		/>
		<path
			fill="#2684fc"
			d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"
		/>
		<path
			fill="#ffba00"
			d="M73.4 26.5 60.7 4.5c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25 59.8 53h27.45c0-1.55-.4-3.1-1.2-4.5z"
		/>
	</svg>
);

const GoogleSheetsLogo: Logo = (props) => (
	<svg viewBox="0 0 74 100" aria-hidden {...props}>
		<path
			fill="#0f9d58"
			d="M45.398 1.43H7.867c-3.643 0-6.623 2.98-6.623 6.624v83.893c0 3.642 2.98 6.623 6.623 6.623h57.4c3.643 0 6.624-2.98 6.624-6.623V27.923L56.436 16.884z"
		/>
		<path
			fill="#f1f1f1"
			d="M18.905 48.896v32.012H54.23V48.896zM34.36 76.493H23.321v-5.52h11.038zm0-8.831H23.321v-5.52h11.038zm0-8.831H23.321v-5.52h11.038zm15.454 17.662H38.775v-5.52h11.038zm0-8.831H38.775v-5.52h11.038zm0-8.831H38.775v-5.52h11.038z"
		/>
		<path
			fill="#87ceac"
			d="M45.398 1.43V21.3a6.62 6.62 0 0 0 6.623 6.623h19.87z"
		/>
	</svg>
);

const GoogleAnalyticsLogo: Logo = (props) => (
	<svg viewBox="0 0 256 284" aria-hidden {...props}>
		<path
			fill="#f9ab00"
			d="M256.003 247.933a35.224 35.224 0 0 1-39.376 35.161c-18.044-2.67-31.266-18.371-30.826-36.606V36.845C185.365 18.591 198.62 2.881 216.687.24a35.22 35.22 0 0 1 39.316 35.16z"
		/>
		<path
			fill="#e37400"
			d="M35.101 213.193c19.386 0 35.101 15.716 35.101 35.101c0 19.386-15.715 35.101-35.101 35.101S0 267.68 0 248.295s15.715-35.102 35.101-35.102m92.358-106.387c-19.477 1.068-34.59 17.406-34.137 36.908v94.285c0 25.588 11.259 41.122 27.755 44.433a35.16 35.16 0 0 0 42.146-34.56V142.089a35.22 35.22 0 0 0-35.764-35.282"
		/>
	</svg>
);

const APP_LOGOS: Record<AppName, Logo> = {
	WhatsApp: simpleIcon(siWhatsapp),
	HubSpot: simpleIcon(siHubspot),
	n8n: simpleIcon(siN8n),
	Salesforce: SalesforceLogo,
	"Google Drive": GoogleDriveLogo,
	Notion: NotionLogo,
	"Google Sheets": GoogleSheetsLogo,
	Claude: ClaudeLogo,
	OpenAI: OpenaiLogo,
	Gemini: GeminiLogo,
	Slack: SlackLogo,
	GitHub: GithubLogo,
	"Google Analytics": GoogleAnalyticsLogo,
};

const STAGE_ICONS = {
	sources: Cable,
	context: FilePen,
	automation: Workflow,
	outcomes: ChartNoAxesColumnIncreasing,
};

const AppLogos = ({
	stage,
	tiles,
	worksWith,
	className,
}: {
	stage: AiCoreStage;
	tiles: boolean;
	worksWith: string;
	className?: string;
}) => (
	<div
		className={cn(
			"n3-stage-apps flex shrink-0 items-center",
			tiles ? "gap-[0.45em]" : "gap-[0.3em]",
			className,
		)}
	>
		{stage.apps.map((app) => {
			const AppLogo = APP_LOGOS[app];
			return tiles ? (
				<span
					key={app}
					className="grid size-[2.15em] place-items-center rounded-[0.6em] border border-(--color-n3-line) bg-white shadow-[0_1px_2px_rgb(40_50_45/0.06)]"
				>
					<AppLogo className="size-[1.2em]" />
				</span>
			) : (
				<AppLogo key={app} className="size-[1.45em]" />
			);
		})}
		<span className="sr-only">
			{worksWith} {stage.apps.join(", ")}
		</span>
	</div>
);

const StageCardBody = ({
	stage,
	index,
	mainTag,
	worksWith,
}: {
	stage: AiCoreStage;
	index: number;
	mainTag: string;
	worksWith: string;
}) => {
	const main = Boolean(stage.main);
	const Icon = stage.icon ? STAGE_ICONS[stage.icon] : null;
	return (
		<div className="grid grid-cols-[1.35em_minmax(0,1fr)_auto] items-start gap-x-[0.5em]">
			<span className="col-start-1 row-start-1 flex h-[1.64em] items-center text-[0.8em] font-medium text-(--color-n3-grey) tabular-nums">
				{String(index + 1).padStart(2, "0")}
			</span>
			<div
				className={cn(
					"col-start-2 row-start-1 flex flex-wrap items-baseline justify-between gap-x-[0.6em]",
					main && "col-span-2",
				)}
			>
				<p className="m-0 text-[1.05em] leading-[1.25] font-semibold tracking-[-0.015em] text-(--color-n3-ink) md:whitespace-nowrap">
					{stage.title}
				</p>
				{main && (
					<span className="n3-stage-tag shrink-0 text-[0.72em] font-semibold tracking-[0.12em] text-(--color-n3-accent) uppercase">
						{mainTag}
					</span>
				)}
			</div>
			{Icon && (
				<span className="col-start-1 row-start-2 mt-[0.4em] flex h-[1.276em] items-center">
					<Icon
						className="size-[1.25em] text-(--color-n3-accent)"
						strokeWidth={1.7}
						aria-hidden
					/>
				</span>
			)}
			<div
				className={cn(
					"col-start-2 row-start-2 mt-[0.4em]",
					main && "col-span-2",
				)}
			>
				<p className="n3-stage-items m-0 text-[0.88em] leading-[1.45] text-(--color-n3-grey)">
					{stage.items.join(" · ")}
				</p>
				{main && (
					<AppLogos
						stage={stage}
						tiles
						worksWith={worksWith}
						className="mt-[0.75em] justify-end"
					/>
				)}
			</div>
			{!main && (
				<AppLogos
					stage={stage}
					tiles={false}
					worksWith={worksWith}
					className="col-start-3 row-span-2 row-start-1 self-center"
				/>
			)}
		</div>
	);
};

const pct = (n: number) => `${(n / ARTBOARD) * 100}%`;

const StageCard = ({
	stage,
	index,
	progress,
	open,
	lit,
	mainTag,
	worksWith,
	onHover,
}: {
	stage: AiCoreStage;
	index: number;
	progress: MotionValue<number>;
	open: boolean;
	lit: boolean;
	mainTag: string;
	worksWith: string;
	onHover: (index: number | null) => void;
}) => {
	const dir = stage.side === "left" ? -1 : 1;
	const opacity = useTransform(progress, [0.35, 0.9], [0, 1]);
	const x = useTransform(
		progress,
		[0, 1],
		[-dir * STAGE_CARDS.restInset, dir * STAGE_CARDS.outward],
	);
	const { edge, width } = STAGE_CARDS[stage.side];
	const left = stage.side === "left" ? edge : 100 - edge - width;
	return (
		<li
			style={{ top: pct(cornerY(index)), left: `${left}%`, width: `${width}%` }}
			className="absolute -translate-y-1/2"
		>
			<m.div
				style={{ opacity, x }}
				onPointerEnter={(e: ReactPointerEvent) => {
					if (e.pointerType === "mouse") onHover(index);
				}}
				onPointerLeave={() => onHover(null)}
				className={cn(
					"n3-stage-card px-[0.9em] py-[0.85em]",
					open && "pointer-events-auto",
					lit && "n3-stage-card-lit",
				)}
			>
				<StageCardBody
					stage={stage}
					index={index}
					mainTag={mainTag}
					worksWith={worksWith}
				/>
			</m.div>
		</li>
	);
};

const lineEnds = (plate: number, card: number, side: "left" | "right") => {
	const dir = side === "right" ? 1 : -1;
	return { plateX: plate + dir * 7, nodeX: card - dir * 10 };
};

const StageConnector = ({
	plate,
	card,
	y,
	side,
	index,
	main,
	lit,
	active,
	progress,
}: {
	plate: number;
	card: number;
	y: number;
	side: "left" | "right";
	index: number;
	main: boolean;
	lit: boolean;
	active: boolean;
	progress: MotionValue<number>;
}) => {
	const show = useTransform(progress, [0.55, 0.9], [0, 1]);
	const t = useMotionValue(0);
	const { plateX, nodeX } = lineEnds(plate, card, side);
	const beadX = useTransform(t, (k) => nodeX + (plateX - nodeX) * k);
	const beadOpacity = useTransform(
		[t, show],
		([k, s]: number[]) => s * Math.sin(Math.PI * k),
	);

	useEffect(() => {
		if (!active) return;
		const controls = animate(t, [0, 1], {
			duration: STAGE_CARDS.beadSeconds,
			ease: "easeInOut",
			repeat: Number.POSITIVE_INFINITY,
			repeatDelay: 1.4,
			delay: 0.5 + index * 0.25,
		});
		return () => {
			controls.stop();
			t.set(0);
		};
	}, [active, index, t]);

	return (
		<m.svg
			aria-hidden
			viewBox={`0 0 ${ARTBOARD} ${ARTBOARD}`}
			style={{ opacity: show }}
			className="pointer-events-none absolute inset-0 size-full overflow-visible"
		>
			<line
				x1={plateX}
				x2={nodeX}
				y1={y}
				y2={y}
				stroke="#CFCAC1"
				strokeWidth="1"
			/>
			<m.line
				x1={plateX}
				x2={nodeX}
				y1={y}
				y2={y}
				stroke={DOT}
				strokeWidth="1.2"
				initial={false}
				animate={{ opacity: lit ? 0.9 : 0 }}
				transition={{ duration: 0.25 }}
			/>
			<circle cx={plateX} cy={y} r="2.6" fill="#A8A399" />
			<m.circle
				cx={nodeX}
				cy={y}
				r={main ? 10 : 8}
				fill={GLOW}
				initial={false}
				animate={{ opacity: lit || main ? 0.3 : 0.16 }}
				transition={{ duration: 0.25 }}
			/>
			<circle cx={nodeX} cy={y} r="3.6" fill={DOT} />
			<m.circle
				cx={beadX}
				cy={y}
				r="2.6"
				fill={DOT}
				style={{ opacity: beadOpacity }}
			/>
		</m.svg>
	);
};

/* ---------- Composición ---------- */
const subscribeToVisibility = (onChange: () => void) => {
	document.addEventListener("visibilitychange", onChange);
	return () => document.removeEventListener("visibilitychange", onChange);
};

const ParallaxLayer = ({
	x,
	y,
	reach,
	children,
}: {
	x: MotionValue<number>;
	y: MotionValue<number>;
	reach: number;
	children: ReactNode;
}) => {
	const tx = useTransform(x, (v) => v * reach);
	const ty = useTransform(y, (v) => v * reach);
	return (
		<m.div
			style={{ x: tx, y: ty }}
			className="pointer-events-none absolute inset-0"
		>
			{children}
		</m.div>
	);
};

const Tilted = ({
	rotateX,
	rotateY,
	children,
}: {
	rotateX: MotionValue<number>;
	rotateY: MotionValue<number>;
	children: ReactNode;
}) => (
	<div className="pointer-events-none absolute inset-0 [perspective:1400px]">
		<m.div style={{ rotateX, rotateY }} className="absolute inset-0">
			<div className="n3-float absolute inset-0">{children}</div>
		</m.div>
	</div>
);

/**
 * Móvil (bajo md): las tarjetas no caben alrededor del núcleo, así que van debajo en un carrusel
 * que avanza solo (una capa cada 3.2 s), con puntos para elegir y deslizar con el dedo. Con
 * movimiento reducido no avanza solo.
 */
const CAROUSEL_MS = 3200;

const StageCarousel = ({
	stages,
	mainTag,
	worksWith,
	listLabel,
	reduce,
}: {
	stages: AiCoreStage[];
	mainTag: string;
	worksWith: string;
	listLabel: string;
	reduce: boolean;
}) => {
	const [index, setIndex] = useState(0);
	const [held, setHeld] = useState(false);
	const ref = useRef<HTMLDivElement>(null);
	const inView = useInView(ref, { margin: "-20% 0px" });
	const startX = useRef<number | null>(null);

	useEffect(() => {
		if (reduce || held || !inView) return;
		const id = window.setTimeout(
			// Lee `index`: así el tiempo vuelve a empezar al elegir una capa a mano.
			() => setIndex((index + 1) % stages.length),
			CAROUSEL_MS,
		);
		return () => window.clearTimeout(id);
	}, [index, reduce, held, inView, stages.length]);

	const go = (i: number) => setIndex((i + stages.length) % stages.length);

	return (
		<div ref={ref} className="n3-carousel mt-2 md:hidden">
			<div
				className="overflow-hidden"
				onPointerDown={(e) => {
					startX.current = e.clientX;
					setHeld(true);
				}}
				onPointerUp={(e) => {
					const dx = startX.current === null ? 0 : e.clientX - startX.current;
					if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
					startX.current = null;
					setHeld(false);
				}}
				onPointerCancel={() => {
					startX.current = null;
					setHeld(false);
				}}
			>
				<ul
					aria-label={listLabel}
					className="m-0 flex list-none p-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
					style={{ transform: `translateX(-${index * 100}%)` }}
				>
					{stages.map((stage, i) => (
						<li
							key={stage.title}
							aria-hidden={i !== index}
							className="w-full shrink-0 px-1 text-[15px]"
						>
							<div
								className={cn(
									"n3-stage-card px-[1em] py-[0.95em]",
									stage.main && "n3-stage-card-lit",
								)}
							>
								<StageCardBody
									stage={stage}
									index={i}
									mainTag={mainTag}
									worksWith={worksWith}
								/>
							</div>
						</li>
					))}
				</ul>
			</div>
			<div className="mt-4 flex justify-center gap-1">
				{stages.map((stage, i) => (
					<button
						key={stage.title}
						type="button"
						aria-label={stage.title}
						aria-current={i === index}
						onClick={() => go(i)}
						className="grid size-8 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-(--color-accent,#ee5622)"
					>
						<span
							className={cn(
								"block h-1.5 rounded-full transition-all duration-300",
								i === index
									? "w-5 bg-(--color-brand,#175967)"
									: "w-1.5 bg-(--color-line,#d9d6d0)",
							)}
						/>
					</button>
				))}
			</div>
		</div>
	);
};

export function AiCore({
	stages,
	hint,
	hintTouch,
	mainTag,
	coreLabel,
	listLabel,
	worksWith,
}: AiCoreProps) {
	const [open, setOpen] = useState(false);
	const [hovered, setHovered] = useState<number | null>(null);
	const pointerType = useRef("mouse");
	const visualRef = useRef<HTMLDivElement>(null);
	const reduce = useReducedMotion() ?? false;
	const onScreen = useInView(visualRef, { initial: true, margin: "40px" });
	const pageVisible = useSyncExternalStore(
		subscribeToVisibility,
		() => !document.hidden,
		() => true,
	);

	const px = useMotionValue(0);
	const py = useMotionValue(0);
	const x = useSpring(px, { stiffness: 55, damping: 18, mass: 0.9 });
	const y = useSpring(py, { stiffness: 55, damping: 18, mass: 0.9 });
	const rotateY = useTransform(x, (v) => v * TILT_DEGREES);
	const target = useMotionValue(0);
	const progress = useSpring(
		target,
		reduce ? { duration: 0.01 } : EXPLODE.spring,
	);
	const rotateX = useTransform(
		[y, progress],
		([v, p]: number[]) => v * -TILT_DEGREES + p * 4,
	);
	const restOpacity = useTransform(progress, [0, 0.04], [1, 0]);
	const explodedOpacity = useTransform(progress, [0, 0.03], [0, 1]);
	const shadowOpacity = useTransform(progress, [0, 1], [1, 0.55]);
	const orbitOpacity = useTransform(
		progress,
		[0, 0.6],
		[1, ORBIT_OPEN_OPACITY],
	);
	const hintOpacity = useTransform(progress, [0, 0.25], [1, 0]);
	const beadsPaused = open || !onScreen || !pageVisible;

	useEffect(() => {
		target.set(open ? 1 : 0);
	}, [open, target]);

	return (
		<LazyMotion features={domAnimation}>
			<div
				ref={visualRef}
				onPointerMove={(e) => {
					if (reduce || e.pointerType !== "mouse") return;
					const box = e.currentTarget.getBoundingClientRect();
					px.set(((e.clientX - box.left) / box.width - 0.5) * 2);
					py.set(((e.clientY - box.top) / box.height - 0.5) * 2);
				}}
				onPointerLeave={() => {
					px.set(0);
					py.set(0);
					setOpen(false);
				}}
				className="n3-root @container relative aspect-square w-full"
			>
				<div className="absolute inset-0">
					<div
						aria-hidden
						className="n3-halo pointer-events-none absolute inset-[6%]"
					/>
					<div className="n3-fade-edge absolute inset-0">
						<ParallaxLayer x={x} y={y} reach={-BACKDROP_PARALLAX}>
							<DepthBackdrop className="absolute inset-0 size-full overflow-visible" />
							<TechnicalBackdrop className="absolute inset-0 size-full overflow-visible" />
						</ParallaxLayer>
					</div>
					<ParallaxLayer x={x} y={y} reach={RING_PARALLAX}>
						<m.div
							style={{ opacity: orbitOpacity }}
							className="absolute inset-0"
						>
							<OrbitalSystem className="absolute inset-0 size-full overflow-visible" />
							<Particles
								half="back"
								animate={!reduce}
								paused={beadsPaused}
								className="absolute inset-0 size-full overflow-visible"
							/>
						</m.div>
					</ParallaxLayer>
					<m.div
						style={{ opacity: shadowOpacity }}
						className="absolute inset-0"
					>
						<CoreShadow className="pointer-events-none absolute inset-0 size-full overflow-visible" />
					</m.div>
					<Tilted rotateX={rotateX} rotateY={rotateY}>
						<m.div
							style={{ opacity: restOpacity }}
							className="absolute inset-0"
						>
							<CoreObject className="absolute inset-0 size-full overflow-visible" />
						</m.div>
						<m.div
							style={{ opacity: explodedOpacity }}
							className="absolute inset-0"
						>
							<ExplodedCore
								progress={progress}
								className="absolute inset-0 size-full overflow-visible"
							/>
						</m.div>
						<div className="pointer-events-none absolute inset-0 hidden md:block">
							{stages.map((stage, i) => {
								const { edge, width } = STAGE_CARDS[stage.side];
								const cardEdge =
									stage.side === "left"
										? (edge + width) * 10
										: (100 - edge - width) * 10;
								return (
									<StageConnector
										key={stage.title}
										plate={tipX(i, stage.side)}
										card={cardEdge}
										y={cornerY(i)}
										side={stage.side}
										index={i}
										main={Boolean(stage.main)}
										lit={hovered === i}
										active={open && !reduce}
										progress={progress}
									/>
								);
							})}
						</div>
					</Tilted>
					<ParallaxLayer x={x} y={y} reach={RING_PARALLAX}>
						<m.div
							style={{ opacity: orbitOpacity }}
							className="absolute inset-0"
						>
							<Particles
								half="front"
								animate={!reduce}
								paused={beadsPaused}
								className="absolute inset-0 size-full overflow-visible"
							/>
						</m.div>
					</ParallaxLayer>
					<Tilted rotateX={rotateX} rotateY={rotateY}>
						<ul
							aria-label={listLabel}
							aria-hidden={!open}
							className="pointer-events-none absolute inset-0 m-0 hidden list-none p-0 text-[clamp(10px,1.7cqw,15px)] md:block"
						>
							{stages.map((stage, i) => (
								<StageCard
									key={stage.title}
									stage={stage}
									index={i}
									progress={progress}
									open={open}
									lit={hovered === i}
									mainTag={mainTag}
									worksWith={worksWith}
									onHover={(index) => {
										setHovered(index);
										if (index !== null && !reduce) setOpen(true);
									}}
								/>
							))}
						</ul>
					</Tilted>
				</div>
				<m.p
					aria-hidden
					style={{ opacity: hintOpacity }}
					className="pointer-events-none absolute top-[84%] left-1/2 m-0 flex -translate-x-1/2 items-center gap-1.5 text-[12.5px] whitespace-nowrap text-(--color-n3-grey)"
				>
					<MousePointer2
						className="size-3.5 text-(--color-n3-accent)"
						strokeWidth={1.8}
					/>
					<span className="[@media(hover:none)]:hidden">{hint}</span>
					<span className="hidden [@media(hover:none)]:inline">
						{hintTouch}
					</span>
				</m.p>
				<button
					type="button"
					aria-expanded={open}
					aria-label={coreLabel}
					onPointerDown={(e: ReactPointerEvent<HTMLButtonElement>) => {
						pointerType.current = e.pointerType;
					}}
					onPointerEnter={(e: ReactPointerEvent<HTMLButtonElement>) => {
						if (e.pointerType === "mouse" && !reduce) setOpen(true);
					}}
					onClick={(e: MouseEvent<HTMLButtonElement>) => {
						if (e.detail === 0 || pointerType.current !== "mouse")
							setOpen((v) => !v);
					}}
					onBlur={() => setOpen(false)}
					className="absolute top-[30%] left-[22%] h-[44%] w-[56%] cursor-default rounded-[3rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-accent,#ee5622)"
				/>
			</div>
			<StageCarousel
				stages={stages}
				mainTag={mainTag}
				worksWith={worksWith}
				listLabel={listLabel}
				reduce={reduce}
			/>
		</LazyMotion>
	);
}

export default AiCore;
