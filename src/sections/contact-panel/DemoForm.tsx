import { useRef } from "react";
import { useDemoForm } from "./use-demo-form";

/**
 * The form's live status line (see use-demo-form.ts). Rendered inside the server-rendered form:
 * it adds the demo submit handling and announces the result in a polite live region.
 */
export default function DemoForm({
	sent,
	invalid,
	sending = "",
	error = "",
}: {
	sent: string;
	invalid: string;
	sending?: string;
	error?: string;
}) {
	const ref = useRef<HTMLParagraphElement>(null);
	const state = useDemoForm(ref);
	const messages = { idle: "", sent, invalid, sending, error };
	const message = messages[state];
	return (
		<p
			ref={ref}
			role="status"
			className="m-0 text-[14px] leading-[20px] font-medium text-(--color-ink,#1e1a1c) not-empty:mt-3"
		>
			{message}
		</p>
	);
}
