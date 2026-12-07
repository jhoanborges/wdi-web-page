/**
 * Pestañas que se turnan solas (isla React con `motion`): a la izquierda la lista de pestañas,
 * a la derecha el "render" de la pestaña activa. Cada 6 s pasa a la siguiente con un fundido;
 * la pestaña activa lleva un riel que se llena mientras corre su tiempo.
 *
 * - Se detiene mientras el puntero o el foco están sobre las pestañas, o fuera de pantalla.
 * - Con movimiento reducido no avanza solo y cambia sin animación.
 * - Teclado: flechas arriba/abajo (o izquierda/derecha), Inicio y Fin, como en un tablist.
 *
 * Adaptado del FeatureSection de karaui, sin shadcn: colores con los tokens de la home y textos
 * por props desde src/content/home.ts.
 */

import {
	AnimatePresence,
	domAnimation,
	LazyMotion,
	m,
	useReducedMotion,
} from "motion/react";
import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { Check, Handshake, Layers, Telescope } from "../../components/icons";

const ICONS = { telescope: Telescope, handshake: Handshake, layers: Layers };

export interface ValueTab {
	/** Nombre de la pestaña (Visión, Misión…). */
	label: string;
	/** Línea corta bajo el nombre. */
	kicker: string;
	/** Frase principal del render. */
	title: string;
	text: string;
	/** Puntos con check en la tarjeta del render. */
	points: string[];
	icon: keyof typeof ICONS;
}

export interface ValueTabsProps {
	items: ValueTab[];
	/** Milisegundos por pestaña. */
	interval?: number;
	/** Nombre accesible de la lista de pestañas. */
	listLabel: string;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Un tono por pestaña: verde de marca, azul río y salvia (con su versión oscura vía tokens). */
const TONES = [
	"var(--color-brand,#175967)",
	"#2f7fa0",
	"var(--color-brand-light,#5fb894)",
];

const cn = (...classes: (string | false | null | undefined)[]) =>
	classes.filter(Boolean).join(" ");

export function ValueTabs({
	items,
	interval = 6000,
	listLabel,
}: ValueTabsProps) {
	const reduce = useReducedMotion();
	const [active, setActive] = useState(0);
	const [holding, setHolding] = useState(false);
	const [inView, setInView] = useState(false);
	const rootRef = useRef<HTMLDivElement>(null);
	const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
	const id = useId();

	// Solo corre el tiempo mientras la sección está en pantalla.
	useEffect(() => {
		const node = rootRef.current;
		if (!node) return;
		const observer = new IntersectionObserver(
			([entry]) => setInView(Boolean(entry?.isIntersecting)),
			{ threshold: 0.35 },
		);
		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	const running = !reduce && !holding && inView;
	const next = () => setActive((i) => (i + 1) % items.length);

	const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
		const keys: Record<string, number> = {
			ArrowDown: 1,
			ArrowRight: 1,
			ArrowUp: -1,
			ArrowLeft: -1,
		};
		let index: number | null = null;
		if (e.key in keys)
			index = (active + keys[e.key] + items.length) % items.length;
		if (e.key === "Home") index = 0;
		if (e.key === "End") index = items.length - 1;
		if (index === null) return;
		e.preventDefault();
		setActive(index);
		tabRefs.current[index]?.focus();
	};

	const tone = TONES[active % TONES.length];

	return (
		<LazyMotion features={domAnimation}>
			<div
				ref={rootRef}
				className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-stretch gap-12 max-[900px]:grid-cols-1 max-[900px]:gap-8"
			>
				<div className="flex flex-col">
					<div
						role="tablist"
						aria-label={listLabel}
						aria-orientation="vertical"
						onKeyDown={onKeyDown}
						onPointerEnter={() => setHolding(true)}
						onPointerLeave={() => setHolding(false)}
						onFocus={() => setHolding(true)}
						onBlur={(e) => {
							if (!e.currentTarget.contains(e.relatedTarget as Node))
								setHolding(false);
						}}
						className="flex flex-col gap-2"
					>
						{items.map((tab, i) => {
							const selected = i === active;
							return (
								<button
									key={tab.label}
									ref={(node) => {
										tabRefs.current[i] = node;
									}}
									type="button"
									role="tab"
									id={`${id}-tab-${i}`}
									aria-selected={selected}
									aria-controls={`${id}-panel`}
									tabIndex={selected ? 0 : -1}
									onClick={() => setActive(i)}
									className={cn(
										"relative flex w-full cursor-pointer gap-5 overflow-hidden rounded-[12px] border-0 py-5 pr-6 pl-7 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent,#ee5622)",
										selected
											? "bg-(--color-sunken,#f7f7f8)"
											: "bg-transparent hover:bg-(--color-sunken,#f7f7f8)/60",
									)}
								>
									{/* Riel de avance: se llena durante el tiempo de la pestaña. */}
									<span
										aria-hidden="true"
										className="absolute top-5 bottom-5 left-3 w-[3px] overflow-hidden rounded-full bg-(--color-line,#e4e4e6)"
									>
										{selected && (
											<span
												key={`${active}-${interval}`}
												className="vt-rail absolute inset-x-0 top-0 block h-full origin-top rounded-full"
												style={{
													background: tone,
													animationDuration: `${interval}ms`,
													animationPlayState: running ? "running" : "paused",
												}}
												onAnimationEnd={next}
											/>
										)}
									</span>
									<span
										className={cn(
											"pt-[3px] text-[14px] font-medium tabular-nums transition-colors duration-300",
											selected
												? "text-(--color-brand,#175967)"
												: "text-(--color-ink-soft,#7a7678)",
										)}
									>
										{String(i + 1).padStart(2, "0")}
									</span>
									<span className="min-w-0 flex-1">
										<span
											className={cn(
												"block text-[22px] leading-[1.3] font-medium tracking-[-0.02em] transition-colors duration-300",
												selected
													? "text-(--color-ink,#1e1a1c)"
													: "text-(--color-ink-soft,#7a7678)",
											)}
										>
											{tab.label}
										</span>
										<span className="mt-1 block text-[15px] leading-[1.5] text-(--color-ink-soft,#7a7678)">
											{tab.kicker}
										</span>
									</span>
								</button>
							);
						})}
					</div>
				</div>

				<div
					id={`${id}-panel`}
					role="tabpanel"
					aria-labelledby={`${id}-tab-${active}`}
					className="vt-stage relative overflow-hidden rounded-[20px] bg-(--color-sunken,#f7f7f8)"
				>
					{/* Brillo del tono de la pestaña: cambia de color con un fundido. */}
					<AnimatePresence initial={false}>
						<m.div
							key={`glow-${active}`}
							aria-hidden="true"
							className="pointer-events-none absolute -top-1/3 -right-1/4 size-[80%] rounded-full blur-[90px]"
							style={{ background: tone }}
							initial={{ opacity: 0 }}
							animate={{ opacity: 0.08 }}
							exit={{ opacity: 0 }}
							transition={{ duration: reduce ? 0 : 0.9, ease: EASE_OUT }}
						/>
					</AnimatePresence>
					<div
						aria-hidden="true"
						className="vt-grid pointer-events-none absolute inset-0"
					/>

					{/* Todas las pestañas apiladas en la misma celda: el alto es el de la más alta y no
					    cambia al pasar de una a otra; solo se ve la activa, con un fundido. */}
					<div className="relative grid h-full">
						{items.map((tab, i) => {
							const selected = i === active;
							const TabIcon = ICONS[tab.icon];
							const tabTone = TONES[i % TONES.length];
							return (
								<m.div
									key={tab.label}
									aria-hidden={!selected}
									initial={false}
									animate={
										selected
											? {
													opacity: 1,
													y: 0,
													filter: "blur(0px)",
													visibility: "visible",
												}
											: {
													opacity: 0,
													y: reduce ? 0 : -10,
													filter: reduce ? "blur(0px)" : "blur(6px)",
													transitionEnd: { visibility: "hidden" },
												}
									}
									transition={{
										duration: reduce ? 0 : 0.55,
										delay: selected && !reduce ? 0.12 : 0,
										ease: EASE_OUT,
									}}
									className="flex flex-col justify-between gap-10 p-12 [grid-area:1/1] max-[560px]:p-7"
								>
									<div>
										<span
											className="grid size-14 place-items-center rounded-[14px] text-white shadow-[0_12px_28px_-12px_rgb(0_0_0/0.35)]"
											style={{ background: tabTone }}
										>
											<TabIcon
												className="size-7"
												strokeWidth={1.7}
												aria-hidden
											/>
										</span>
										<p className="m-0 mt-8 max-w-[560px] font-(family-name:--font-display,ui-sans-serif,system-ui,sans-serif) text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.12] font-medium tracking-[-0.03em] text-(--color-ink,#1e1a1c)">
											{tab.title}
										</p>
										<p className="m-0 mt-5 max-w-[540px] text-[17px] leading-[1.65] text-(--color-ink-muted,#4b4749) max-[560px]:text-[16px]">
											{tab.text}
										</p>
									</div>
									<ul className="m-0 flex list-none flex-wrap gap-2 p-0">
										{tab.points.map((point) => (
											<li
												key={point}
												className="flex items-center gap-2 rounded-full border border-(--color-line,#e4e4e6) bg-(--color-bg,#ffffff) px-4 py-2 text-[14px] leading-[1.4] font-medium text-(--color-ink,#1e1a1c) shadow-[0_1px_2px_rgb(0_0_0/0.04)]"
											>
												<Check
													className="size-4 shrink-0"
													style={{ color: tabTone }}
													strokeWidth={2.4}
													aria-hidden
												/>
												{point}
											</li>
										))}
									</ul>
								</m.div>
							);
						})}
					</div>
				</div>
			</div>
		</LazyMotion>
	);
}

export default ValueTabs;
