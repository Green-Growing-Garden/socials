import Image from "next/image";
import { Slot } from "radix-ui";
import type React from "react";
import { cn } from "@/lib/utils";

function Profile({
	asChild,
	className,
	...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
	const Comp = asChild ? Slot.Root : "div";
	return (
		<Comp
			data-slot={"profile"}
			className={cn("flex flex-col items-center", className)}
			{...props}
		/>
	);
}

function ProfileName({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot={"profile-name"}
			className={cn(
				"bg-linear-to-br from-primary to-secondary bg-clip-text text-4xl text-transparent font-bold leading-tight",
				className,
			)}
			{...props}
		/>
	);
}

function ProfileTag({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot={"profile-tag"}
			className={cn("text-xl text-muted-foreground", className)}
			{...props}
		/>
	);
}

function ProfileDescription({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			data-slot={"profile-description"}
			className={cn("text-muted-foreground", className)}
			{...props}
		/>
	);
}

function ProfileAvatar({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot={"profile-avatar"}
			className={cn(
				"relative size-28 aspect-square rounded-full select-none *:[img:first-child]:size-full",
				"before:absolute before:top-0.5 before:left-0.5 before:size-full before:rounded-full before:bg-linear-to-tr before:-z-10 before:from-primary before:to-secondary before:blur-md",
				"after:absolute after:inset-0 after:rounded-full after:border-2 after:border-primary",
				className,
			)}
			{...props}
		/>
	);
}

function ProfileAvatarImage({
	className,
	...props
}: React.ComponentProps<typeof Image>) {
	return (
		<Image
			data-slot={"profile-avatar-image"}
			className={cn(
				"aspect-square size-full rounded-full object-cover bg-background",
				className,
			)}
			{...props}
		/>
	);
}

function ProfileSeparator({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			data-slot={"profile-separator"}
			className={cn(
				"w-16 h-1 bg-linear-to-br from-primary to-secondary rounded-full",
				className,
			)}
			{...props}
		/>
	);
}

export {
	Profile,
	ProfileName,
	ProfileTag,
	ProfileDescription,
	ProfileAvatar,
	ProfileAvatarImage,
	ProfileSeparator,
};
