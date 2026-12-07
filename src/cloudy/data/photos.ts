/**
 * Fotos de la home: las mismas fotos locales de Unsplash que ya usa el sitio
 * (public/images/flowy/*.webp, originales en public/images/originals/flowy/, créditos en
 * docs/flowy-photo-credits.md). Las personas no son clientes ni personas reales de WDI.
 */
export interface Photo {
	/** Unsplash image id: the file name in public/images/flowy/. */
	id: string;
	alt: string;
	/** Optional focal point (0–1) the crop keeps in view. */
	focus?: { x: number; y: number };
}

export const photos = {
	suit: {
		id: "photo-1600878459138-e1123b37cb30",
		alt: "Hombre sonriente con saco negro",
	},
	glasses: {
		id: "photo-1701980889802-55ff39e2e973",
		alt: "Hombre sonriente con lentes",
	},
	curly: {
		id: "photo-1568602471122-7832951cc4c5",
		alt: "Hombre de cabello rizado con lentes",
	},
	beardBlue: {
		id: "photo-1758523671918-cfe797ba54cb",
		alt: "Hombre sonriente con barba",
	},
	blueShirt: {
		id: "photo-1746813627978-02ecacd2e572",
		alt: "Hombre sonriente con camisa azul",
	},
	bald: {
		id: "photo-1579983926774-399a9cb765c3",
		alt: "Hombre calvo y sonriente con barba",
	},
	navy: {
		id: "photo-1757744705465-ea08b0ddc38a",
		alt: "Joven sonriente con suéter azul marino",
	},
	tee: {
		id: "photo-1592234789031-94bf65f630ed",
		alt: "Hombre sonriente con playera blanca",
	},
	plaid: {
		id: "photo-1656399910161-8efafd973a29",
		alt: "Hombre sonriente de cabello corto oscuro",
	},
	beardGlasses: {
		id: "photo-1676989880361-091e12efc056",
		alt: "Hombre con barba y lentes",
	},
	crewNeck: {
		id: "photo-1590086782792-42dd2350140d",
		alt: "Hombre con playera azul de cuello redondo",
	},
	henley: {
		id: "photo-1688120320226-a73ed520c8b7",
		alt: "Hombre sonriente con traje azul",
	},
	curlyGlasses: {
		id: "photo-1568602471122-7832951cc4c5",
		alt: "Hombre sonriente de cabello rizado y lentes",
	},
	outdoor: {
		id: "photo-1564564244660-5d73c057f2d2",
		alt: "Hombre sonriente con playera blanca al aire libre",
	},
	office: {
		id: "photo-1758598497528-d8d9b3f22894",
		alt: "Hombre sonriente con barba en una oficina",
	},
	phone: {
		id: "photo-1600377257249-722d396fa7c2",
		alt: "Hombre sonriente hablando por teléfono",
	},
	smileOutdoor: {
		id: "photo-1522529599102-193c0d76b5b6",
		alt: "Hombre sonriente al aire libre",
	},
	laugh: {
		id: "photo-1583264277168-58ceba4b84e7",
		alt: "Hombre riendo con playera gris",
	},
	lounge: {
		id: "photo-1661983228566-db6f487206d1",
		alt: "Hombre con barba trabajando en su laptop desde un sillón",
	},
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/**
 * Local photo for a slot of the given size: the 240px square crop for avatars (up to 120px),
 * the 1000px original otherwise. The section crops it with object-cover.
 */
export function url(key: PhotoKey, w: number, h?: number): string {
	const p: Photo = photos[key];
	const small = Math.max(w, h ?? w) <= 120;
	return `/images/flowy/${p.id}${small ? "-sm" : ""}.webp`;
}

/** Alt text of a photo. */
export const alt = (key: PhotoKey) => photos[key].alt;
