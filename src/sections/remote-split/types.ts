/** Item types for the remote split. */

/** The progress card in the mockup: a title, a bar filled to `progress` percent and two end labels. */
export type ProgressCard = {
	title: string;
	progress: number;
	startLabel: string;
	endLabel: string;
};

/** The dark profile card in the mockup. Without a photo a neutral circle with the initial renders. */
export type ProfileCard = {
	name: string;
	role: string;
	photo?: string;
	rows: string[];
};
