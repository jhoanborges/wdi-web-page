/** Sets `data-<name>="true"` on an element, or removes it: the markup styles these with data-[…] variants. */
export function setFlag(el: HTMLElement, name: string, on: boolean): void {
	if (on) el.setAttribute(`data-${name}`, "true");
	else el.removeAttribute(`data-${name}`);
}
