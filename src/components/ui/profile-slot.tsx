import { Slot } from "radix-ui";
import type React from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

function ProfileSlot({
	className,
	asChild,
	...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
	const Comp = asChild ? Slot.Root : "div";

	return (
		<Comp
			className={cn(
				"relative p-4 flex items-center gap-3 bg-card backdrop-blur-md border rounded-xl overflow-hidden outline-none [&_svg:not([class*='text-'])]:text-primary [&_svg:not([class*='size-'])]:size-5 [&_svg:not([class*='transition-'])]:transition-colors",
				className,
			)}
			{...props}
		/>
	);
}

function ProfileSlotButton({
	className,
	asChild,
	...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
	const Comp = asChild ? Slot.Root : "button";

	return (
		<ProfileSlot asChild>
			<Comp
				className={cn(
					"after:absolute after:inset-0 after:bg-linear-to-br after:from-primary/10 after:to-secondary/10 after:opacity-0 after:transition-opacity hover:after:opacity-100 focus-visible:after:opacity-100",
					className,
				)}
				{...props}
			/>
		</ProfileSlot>
	);
}

function ProfileSlotCard({
	className,
	...props
}: React.ComponentProps<typeof Card>) {
	return (
		<ProfileSlot asChild>
			<Card className={cn("px-0 py-6 items-stretch", className)} {...props} />
		</ProfileSlot>
	);
}

export { ProfileSlot, ProfileSlotButton, ProfileSlotCard };
