/**
 * Photos used by the template pages: free Unsplash photos (Unsplash License), downloaded from the
 * live Flowy demo into public/images/flowy/. Credits for every id are in docs/flowy-photo-credits.md.
 *
 * To use your own photo, replace the `id` (the `photo-…` part of an images.unsplash.com address)
 * or pass any image URL to the section directly in src/content/*.ts. The people shown are models
 * in stock photos, not the sample names used in the page copy.
 */
export type Photo = {
	id: string;
	alt: string;
	/** Photographer and the Unsplash photo page, for PHOTO-CREDITS.md. */
	by: string;
	page: string;
};

const P = (id: string, alt: string, by: string, page: string): Photo => ({
	id,
	alt,
	by,
	page,
});

export const photos = {
	// --- A: shared pages ---
	// --- end A ---
	// --- B: home v1 ---
	hLaptop: P(
		"photo-1661983228566-db6f487206d1",
		"Hombre con barba trabajando en su laptop desde un sillón",
		"Jonathan Borba",
		"https://unsplash.com/photos/dE_91_0ZYgA",
	),
	hAvatarGlasses: P(
		"photo-1701980889802-55ff39e2e973",
		"Retrato de un hombre sonriente con lentes",
		"Divyank Sachdeva",
		"https://unsplash.com/photos/iQLqpFqzwnc",
	),
	hAvatarNavy: P(
		"photo-1757744705465-ea08b0ddc38a",
		"Retrato de un joven sonriente con suéter azul marino",
		"Josias Garibay",
		"https://unsplash.com/photos/rifCUO-4X8k",
	),
	hAvatarBeard: P(
		"photo-1758523671918-cfe797ba54cb",
		"Retrato de un hombre sonriente con barba",
		"Vitaly Gariev",
		"https://unsplash.com/photos/SNvrVyUYyK0",
	),
	hAvatarWhiteTee: P(
		"photo-1592234789031-94bf65f630ed",
		"Retrato de un hombre sonriente con playera blanca",
		"sergey mikheev",
		"https://unsplash.com/photos/H982yXJ7vOk",
	),
	hAvatarJacket: P(
		"photo-1600878459138-e1123b37cb30",
		"Retrato de un hombre sonriente con chamarra negra",
		"itay verchik",
		"https://unsplash.com/photos/YmQ8TrsieE4",
	),
	hAvatarCrew: P(
		"photo-1590086782792-42dd2350140d",
		"Retrato de un hombre con playera azul de cuello redondo",
		"Ludovic Migneault",
		"https://unsplash.com/photos/4uj3iZ5m084",
	),
	hAvatarDarkHair: P(
		"photo-1656399910161-8efafd973a29",
		"Retrato de un hombre sonriente de cabello corto oscuro",
		"itay verchik",
		"https://unsplash.com/photos/sgYGdrslz50",
	),
	hAvatarSuit: P(
		"photo-1688120320226-a73ed520c8b7",
		"Retrato de un hombre sonriente con traje azul",
		"Samson Balogun",
		"https://unsplash.com/photos/xbB9xhLOc0I",
	),
	hQuoteOutdoor: P(
		"photo-1564564244660-5d73c057f2d2",
		"Retrato de un hombre sonriente con playera blanca al aire libre",
		"Irene Strong",
		"https://unsplash.com/photos/man-wearing-white-crew-neck-shirt-outdoor-selective-focus-photography-TMt3JGoVlng",
	),
	hQuoteCurly: P(
		"photo-1568602471122-7832951cc4c5",
		"Retrato de un hombre sonriente de cabello rizado y lentes",
		"Christian Buehner",
		"https://unsplash.com/photos/smiling-man-with-glasses-and-beard-portrait-DItYlc26zVI",
	),
	hQuoteOffice: P(
		"photo-1758598497528-d8d9b3f22894",
		"Hombre sonriente con barba en una oficina",
		"Vitaly Gariev",
		"https://unsplash.com/photos/man-smiling-at-the-camera-in-an-office-s1bs62wen3E",
	),
	hWorkshop: P(
		"photo-1758876022473-d3d8513f15d3",
		"Dos colegas planean un proyecto frente a un muro de notas adhesivas",
		"Vitaly Gariev",
		"https://unsplash.com/photos/two-colleagues-brainstorming-with-sticky-notes-on-wall-JDQQVA9-Nw0",
	),
	hTeamMeeting: P(
		"photo-1758518731706-be5d5230e5a5",
		"Equipo de trabajo en una reunión de consultoría en una oficina",
		"Vitaly Gariev",
		"https://unsplash.com/photos/diverse-business-team-collaborating-in-a-modern-office-_4tpElFQemQ",
	),
	hPhone: P(
		"photo-1600377257249-722d396fa7c2",
		"Hombre sonriente hablando por teléfono",
		"RKTW extend",
		"https://unsplash.com/photos/8tQd11w77l0",
	),
	hSmileOutdoor: P(
		"photo-1522529599102-193c0d76b5b6",
		"Retrato de un hombre sonriente al aire libre",
		"Elizeu Dias",
		"https://unsplash.com/photos/selective-focus-of-man-smiling-during-daytime-2EGNqazbAMk",
	),
	hTryLaugh: P(
		"photo-1583264277168-58ceba4b84e7",
		"Retrato de un hombre riendo con playera gris",
		"Nathan Dumlao",
		"https://unsplash.com/photos/man-in-gray-crew-neck-shirt-smiling-26rK1-bH9Ls",
	),
	hTryGlasses: P(
		"photo-1676989880361-091e12efc056",
		"Retrato de un hombre con barba y lentes",
		"lucas Favre",
		"https://unsplash.com/photos/_kwpH8O-dNo",
	),
	hTryBald: P(
		"photo-1579983926774-399a9cb765c3",
		"Retrato de un hombre calvo y sonriente con barba",
		"Chalo Garcia",
		"https://unsplash.com/photos/2mWKL_I70qk",
	),
	hTryBlueShirt: P(
		"photo-1746813627978-02ecacd2e572",
		"Retrato de un hombre sonriente con camisa azul",
		"PodMatch",
		"https://unsplash.com/photos/cCw39stVeKI",
	),
	// --- end B ---
	// --- C: home v2 ---
	// --- end C ---
	// --- D: pricing, about, integrations, customer stories ---
	// --- end D ---
	// --- E: features, stories, blog, careers, trial, contact ---
	ePostDesk: P(
		"photo-1449247709967-d4461a6a6103",
		"A white desk with a chair and a framed print in a bright room",
		"Bench Accounting",
		"https://unsplash.com/photos/white-wooden-table-near-brown-chair-nvzvOPQW0gc",
	),
	ePostTablet: P(
		"photo-1758525588839-97e6313401e7",
		"A smiling man in a suit looking at a tablet",
		"Vitaly Gariev",
		"https://unsplash.com/photos/man-in-suit-smiling-while-looking-at-tablet-3HIMo3EGwpk",
	),
	ePostLaptopPair: P(
		"photo-1758519288726-10e09a4af697",
		"Two men working together on a laptop",
		"Vitaly Gariev",
		"https://unsplash.com/photos/two-businessmen-collaborating-on-a-laptop-gFFYb5Sq1wY",
	),
	ePostKeyboard: P(
		"photo-1518655048521-f130df041f66",
		"A keyboard, a cup of coffee and a pen on a white desk",
		"Leone Venter",
		"https://unsplash.com/photos/magic-keyboard-beside-mug-and-click-pen-VieM9BdZKFo",
	),
	eArticleNotebook: P(
		"photo-1612367980327-7454a7276aa7",
		"A blank spiral notebook and a pen on a wooden table",
		"Kelly Sikkema",
		"https://unsplash.com/photos/2q_frVRXWfQ",
	),
	eCareerSofa: P(
		"photo-1686578723437-b0a47ad37c47",
		"Two men on a sofa working on laptops",
		"Tim Welsh",
		"https://unsplash.com/photos/a-man-sitting-on-a-couch-using-a-laptop-computer-PcPeHhnQIps",
	),
	eCareerLaptop: P(
		"photo-1661983228566-db6f487206d1",
		"A bearded man working on a laptop in a lounge chair",
		"Jonathan Borba",
		"https://unsplash.com/photos/dE_91_0ZYgA",
	),
	eTrialAvatar: P(
		"photo-1620128329124-0d65cfa83141",
		"A man in a blue crew-neck T-shirt",
		"Nguyễn Hiệp",
		"https://unsplash.com/photos/man-in-blue-crew-neck-t-shirt-HMIA3szhlL0",
	),
	// --- end E ---
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/**
 * Local path for a photo. The files live in public/images/flowy/ (WebP, converted from the
 * originals in public/images/originals/flowy/), so nothing is hotlinked from Unsplash.
 * Photos shown at 120px or less (avatars) use the small square variant; the rest use the
 * 1000px version and are cropped by `object-cover` in the sections.
 * `crop` is kept for compatibility with the template and does not change the file.
 */
export function photoUrl(
	key: PhotoKey,
	w: number,
	h: number,
	_crop: "faces" | "entropy" | "center" = "faces",
): string {
	const p: Photo = photos[key];
	const small = Math.max(w, h) <= 120;
	return `/images/flowy/${p.id}${small ? "-sm" : ""}.webp`;
}

/** URL and alt text together, for sections that take `{ src, alt }`. */
export function photo(
	key: PhotoKey,
	w: number,
	h: number,
	crop: "faces" | "entropy" | "center" = "faces",
) {
	return { src: photoUrl(key, w, h, crop), alt: photos[key].alt };
}
