/**
 * Íconos de línea en SVG en línea, para no cargar lucide-react (en desarrollo Vite pre-empaqueta
 * el paquete entero, unos 4.5 MB). Trazos copiados de Lucide (https://lucide.dev, licencia ISC).
 * Mismas props que un <svg>: `className`, `strokeWidth`, `style`, `aria-hidden`…
 */
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round",
} as const;

export const Cable = (props: IconProps) => (
	<svg {...base} aria-hidden="true" {...props}>
		<path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
		<path d="M17 21v-2" />
		<path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
		<path d="M21 21v-2" />
		<path d="M3 5V3" />
		<path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
		<path d="M7 5V3" />
	</svg>
);

export const ChartNoAxesColumnIncreasing = (props: IconProps) => (
	<svg {...base} aria-hidden="true" {...props}>
		<path d="M5 21v-6" />
		<path d="M12 21V9" />
		<path d="M19 21V3" />
	</svg>
);

export const FilePen = (props: IconProps) => (
	<svg {...base} aria-hidden="true" {...props}>
		<path d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" />
		<path d="M14 2v5a1 1 0 0 0 1 1h5" />
		<path d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" />
	</svg>
);

export const MousePointer2 = (props: IconProps) => (
	<svg {...base} aria-hidden="true" {...props}>
		<path d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
	</svg>
);

export const Workflow = (props: IconProps) => (
	<svg {...base} aria-hidden="true" {...props}>
		<rect width="8" height="8" x="3" y="3" rx="2" />
		<path d="M7 11v4a2 2 0 0 0 2 2h4" />
		<rect width="8" height="8" x="13" y="13" rx="2" />
	</svg>
);

export const Check = (props: IconProps) => (
	<svg {...base} aria-hidden="true" {...props}>
		<path d="M20 6 9 17l-5-5" />
	</svg>
);

export const Handshake = (props: IconProps) => (
	<svg {...base} aria-hidden="true" {...props}>
		<path d="m11 17 2 2a1 1 0 1 0 3-3" />
		<path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
		<path d="m21 3 1 11h-2" />
		<path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
		<path d="M3 4h8" />
	</svg>
);

export const Layers = (props: IconProps) => (
	<svg {...base} aria-hidden="true" {...props}>
		<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
		<path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
		<path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
	</svg>
);

export const Telescope = (props: IconProps) => (
	<svg {...base} aria-hidden="true" {...props}>
		<path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44" />
		<path d="m13.56 11.747 4.332-.924" />
		<path d="m16 21-3.105-6.21" />
		<path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z" />
		<path d="m6.158 8.633 1.114 4.456" />
		<path d="m8 21 3.105-6.21" />
		<circle cx="12" cy="13" r="2" />
	</svg>
);

export const Moon = (props: IconProps) => (
	<svg {...base} aria-hidden="true" {...props}>
		<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
	</svg>
);

export const Sun = (props: IconProps) => (
	<svg {...base} aria-hidden="true" {...props}>
		<circle cx="12" cy="12" r="4" />
		<path d="M12 2v2" />
		<path d="M12 20v2" />
		<path d="m4.93 4.93 1.41 1.41" />
		<path d="m17.66 17.66 1.41 1.41" />
		<path d="M2 12h2" />
		<path d="M20 12h2" />
		<path d="m6.34 17.66-1.41 1.41" />
		<path d="m19.07 4.93-1.41 1.41" />
	</svg>
);
