/**
 * Secuencia de cuadros ligada al scroll (sección AiScroll). Lee del elemento de la sección:
 * `data-frames` (cuántos), `data-src` (ruta con `{n}`) y `data-pad` (ceros del número).
 *
 * - El avance va de 0 (la sección llega arriba) a 1 (su final llega abajo de la pantalla).
 * - El cuadro que se pinta sigue al del avance con un suavizado (LERP); con movimiento
 *   reducido salta directo, sin suavizado.
 * - Los cuadros cargan cuando la sección se acerca: primero uno de cada ocho, luego el resto.
 *   Si un cuadro aún no llega se pinta el más cercano ya cargado (nunca queda en blanco).
 * - El cuadro se pinta más chico que la pantalla (la mano a un tamaño cómodo), sobre el color
 *   de fondo del video y con los bordes desvanecidos, así no se nota el recorte. A lo más con
 *   densidad 2.
 * - En escritorio corre la mano al lado contrario del texto del capítulo (`data-side`), con un
 *   paneo suave; en móvil la sube, para dejar el texto abajo.
 * - Pone `data-chapter` (índice del capítulo activo) en la sección.
 * - Activa el capítulo que toca (`data-active`), marca los tramos de la barra (`data-done`,
 *   `data-active`) y llena cada uno con `--fill` (0 a 1) mientras dura su capítulo.
 * - El dibujo se detiene cuando la sección no está en pantalla o la pestaña está oculta.
 */

const LERP = 0.14;
/** Suavizado del paneo de la mano al cambiar de capítulo. */
const PAN_LERP = 0.08;
/** Alto del cuadro respecto a la pantalla: escritorio (900px+) y móvil. */
const HEIGHT_DESKTOP = 0.8;
const HEIGHT_MOBILE = 0.62;
/** Cuánto se corre la mano en escritorio, como parte del ancho de la pantalla. */
const PAN_SHIFT = 0.2;
/** Color de fondo de respaldo (el real se mide en cada cuadro: el video se aclara al avanzar). */
const BACKDROP = "#ffffff";
/**
 * Ancho del desvanecido de cada borde del cuadro, como parte de su tamaño. Es corto: los
 * cuadros ya vienen limpios (sin reflejo bajo la muñeca) y solo oculta el recorte.
 */
const FADE = 0.06;
const FADE_BOTTOM = 0.12;

export function initFrameScroll(section: HTMLElement): void {
	const found = section.querySelector<HTMLCanvasElement>(".ai-canvas");
	const found2d = found?.getContext("2d");
	if (!found || !found2d) return;
	const canvas: HTMLCanvasElement = found;
	const context: CanvasRenderingContext2D = found2d;

	const count = Number(section.dataset.frames ?? 0);
	const pattern = section.dataset.src ?? "";
	const pad = Number(section.dataset.pad ?? 3);
	if (!count || !pattern) return;

	const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const chapters = [...section.querySelectorAll<HTMLElement>(".ai-chapter")];
	const steps = [...section.querySelectorAll<HTMLElement>("[data-step]")];
	const images: (HTMLImageElement | null)[] = Array(count).fill(null);
	const loaded: boolean[] = Array(count).fill(false);
	/** Color del borde de cada cuadro, para pintar el fondo igual y que no se note el recorte. */
	const backdrops: string[] = Array(count).fill(BACKDROP);
	const probe = document.createElement("canvas");
	probe.width = 1;
	probe.height = 1;
	const probe2d = probe.getContext("2d", { willReadFrequently: true });

	let target = 0;
	let current = 0;
	let drawn = -1;
	let drawnPan = Number.NaN;
	let pan = 0;
	let panTarget = 0;
	let activeChapter = -1;
	let visible = false;
	let frame = 0;

	const urlFor = (index: number) =>
		pattern.replace("{n}", String(index + 1).padStart(pad, "0"));

	function load(index: number): Promise<void> {
		if (images[index]) return Promise.resolve();
		const image = new Image();
		image.decoding = "async";
		images[index] = image;
		return new Promise((resolve) => {
			image.onload = () => {
				loaded[index] = true;
				backdrops[index] = edgeColor(image);
				if (drawn < 0 || Math.round(current) === index) schedule(true);
				resolve();
			};
			image.onerror = () => resolve();
			image.src = urlFor(index);
		});
	}

	async function loadAll(): Promise<void> {
		await load(0);
		const first: number[] = [];
		const rest: number[] = [];
		for (let i = 1; i < count; i++) (i % 8 === 0 ? first : rest).push(i);
		await Promise.all(first.map(load));
		for (let i = 0; i < rest.length; i += 12)
			await Promise.all(rest.slice(i, i + 12).map(load));
	}

	/** Color medio de una esquina del cuadro (el fondo del video). */
	function edgeColor(image: HTMLImageElement): string {
		if (!probe2d) return BACKDROP;
		probe2d.drawImage(image, 0, 0, 24, 24, 0, 0, 1, 1);
		const [r, g, b] = probe2d.getImageData(0, 0, 1, 1).data;
		return `rgb(${r} ${g} ${b})`;
	}

	function nearestLoaded(index: number): number {
		for (let d = 0; d < count; d++) {
			if (index - d >= 0 && loaded[index - d]) return index - d;
			if (index + d < count && loaded[index + d]) return index + d;
		}
		return -1;
	}

	function resize(): void {
		const ratio = Math.min(window.devicePixelRatio || 1, 2);
		const width = Math.round(canvas.clientWidth * ratio);
		const height = Math.round(canvas.clientHeight * ratio);
		if (canvas.width !== width || canvas.height !== height) {
			canvas.width = width;
			canvas.height = height;
			drawn = -1;
		}
	}

	function draw(index: number): void {
		const available = nearestLoaded(index);
		if (available < 0 || (available === drawn && pan === drawnPan)) return;
		const image = images[available];
		if (!image) return;
		const desktop = window.innerWidth >= 900;
		const scale =
			(canvas.height * (desktop ? HEIGHT_DESKTOP : HEIGHT_MOBILE)) /
			image.naturalHeight;
		const width = image.naturalWidth * scale;
		const height = image.naturalHeight * scale;
		const x = (canvas.width - width) / 2 + pan * canvas.width * PAN_SHIFT;
		const y = desktop
			? (canvas.height - height) / 2 + canvas.height * 0.04
			: canvas.height * 0.12;
		const backdrop = backdrops[available];
		context.fillStyle = backdrop;
		context.fillRect(0, 0, canvas.width, canvas.height);
		context.drawImage(image, x, y, width, height);
		fadeEdges(x, y, width, height, backdrop);
		drawn = available;
		drawnPan = pan;
		if (!section.hasAttribute("data-ready"))
			section.setAttribute("data-ready", "");
	}

	/** Desvanece los cuatro bordes del cuadro hacia el color de fondo. */
	function fadeEdges(
		x: number,
		y: number,
		width: number,
		height: number,
		backdrop: string,
	): void {
		const fx = width * FADE;
		const fy = height * FADE;
		// Abajo un poco más: al inicio la muñeca llega al borde del cuadro.
		const fb = height * FADE_BOTTOM;
		const edges: [
			number,
			number,
			number,
			number,
			number,
			number,
			number,
			number,
		][] = [
			[x, y, x + fx, y, x, y, fx, height],
			[x + width, y, x + width - fx, y, x + width - fx, y, fx, height],
			[x, y, x, y + fy, x, y, width, fy],
			[x, y + height, x, y + height - fb, x, y + height - fb, width, fb],
		];
		for (const [x0, y0, x1, y1, rx, ry, rw, rh] of edges) {
			const gradient = context.createLinearGradient(x0, y0, x1, y1);
			gradient.addColorStop(0, backdrop);
			gradient.addColorStop(1, backdrop.replace(")", " / 0)"));
			context.fillStyle = gradient;
			context.fillRect(rx, ry, rw, rh);
		}
	}

	function progress(): number {
		const rect = section.getBoundingClientRect();
		const travel = rect.height - window.innerHeight;
		return travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
	}

	function setChapter(p: number): void {
		const index = Math.min(
			chapters.length - 1,
			Math.floor(p * chapters.length),
		);
		steps.forEach((step, i) => {
			const fill = Math.min(1, Math.max(0, p * steps.length - i));
			step.style.setProperty("--fill", fill.toFixed(3));
		});
		if (index === activeChapter) return;
		activeChapter = index;
		section.dataset.chapter = String(index);
		chapters.forEach((chapter, i) => {
			const active = i === index;
			chapter.toggleAttribute("data-active", active);
			// Texto a la izquierda: la mano se va a la derecha, y al revés.
			if (active) panTarget = chapter.dataset.side === "right" ? -1 : 1;
			// Vuelve a disparar la entrada palabra por palabra del título (fx.ts).
			const heading = chapter.querySelector<HTMLElement>("[data-fx-heading]");
			if (heading?.querySelector(".fx-word"))
				heading.dataset.fxSplit = active ? "shown" : "hidden";
		});
		steps.forEach((step, i) => {
			step.toggleAttribute("data-active", i === index);
			step.toggleAttribute("data-done", i < index);
		});
	}

	function tick(): void {
		frame = 0;
		const p = progress();
		setChapter(p);
		target = p * (count - 1);
		current = reduced ? target : current + (target - current) * LERP;
		if (Math.abs(target - current) < 0.01) current = target;
		const goal = window.innerWidth >= 900 ? panTarget : 0;
		pan = reduced ? goal : pan + (goal - pan) * PAN_LERP;
		if (Math.abs(goal - pan) < 0.002) pan = goal;
		draw(Math.round(current));
		if (visible && (current !== target || pan !== goal)) schedule();
	}

	function schedule(force = false): void {
		if (force) {
			drawn = -1;
			drawnPan = Number.NaN;
		}
		if (!frame) frame = requestAnimationFrame(tick);
	}

	let started = false;
	const observer = new IntersectionObserver(
		(entries) => {
			visible = entries.some((entry) => entry.isIntersecting);
			if (visible && !started) {
				started = true;
				void loadAll();
			}
			if (visible) schedule();
		},
		{ rootMargin: "100% 0px 100% 0px" },
	);
	observer.observe(section);

	resize();
	window.addEventListener(
		"scroll",
		() => {
			if (visible) schedule();
		},
		{ passive: true },
	);
	window.addEventListener("resize", () => {
		resize();
		schedule(true);
	});
	document.addEventListener("visibilitychange", () => {
		if (!document.hidden && visible) schedule(true);
	});
	setChapter(progress());
}
