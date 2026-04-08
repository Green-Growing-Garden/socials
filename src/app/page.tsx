import { ArrowRightIcon, ExternalLinkIcon } from "lucide-react";
import Link from "next/link";
import { Slot } from "radix-ui";
import type React from "react";
import { ContactFormCardContent } from "@/components/forms/contact";
import { InstagramIcon } from "@/components/icons/instagram";
import { MailIcon } from "@/components/icons/mail";
import { TiktokIcon } from "@/components/icons/tiktok";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Copyright } from "@/components/ui/copyright";
import {
	Profile,
	ProfileAvatar,
	ProfileAvatarImage,
	ProfileName,
	ProfileSeparator,
	ProfileTag,
} from "@/components/ui/profile";
import {
	ProfileSlotButton,
	ProfileSlotCard,
} from "@/components/ui/profile-slot";

type SlotConfig = (SlotLink | SlotCollapsible)[];

type GenericSlot<T extends string> = {
	type: T;
	id: string;
	title: string;
	icon: React.ReactNode;
};

type SlotLink = GenericSlot<"link"> & { href: string };

type SlotCollapsible = GenericSlot<"collapsible"> & {
	collapsibleContent: React.JSX.Element;
};

const slots: SlotConfig = [
	{
		type: "link",
		id: "instagram",
		title: "Instagram",
		icon: <InstagramIcon />,
		href: "https://www.instagram.com/green.growing.garden/",
	},
	{
		type: "link",
		id: "tiktok",
		title: "TikTok",
		icon: <TiktokIcon />,
		href: "https://www.tiktok.com/@green.growing.garden",
	},
	{
		type: "collapsible",
		id: "contact",
		title: "Contact us",
		icon: <MailIcon />,
		collapsibleContent: (
			<ProfileSlotCard>
				<ContactFormCardContent />
			</ProfileSlotCard>
		),
	},
];

export default function App() {
	return (
		<main
			className={
				"w-full max-w-xl min-h-dvh mx-auto px-6 py-12 relative z-10 flex flex-col"
			}
		>
			<Profile
				className={
					"mb-10 text-center fadein slide-in-from-bottom-5 duration-700 delay-[300ms]"
				}
				asChild
			>
				<header className={""}>
					<ProfileAvatar className={"mb-6"}>
						<ProfileAvatarImage
							width={1000}
							height={1000}
							src={"/avatar.png"}
							alt={""}
						/>
					</ProfileAvatar>
					<ProfileName className={"fadein duration-700 delay-[500ms]"}>
						<h1>Green Growing Garden</h1>
					</ProfileName>
					<ProfileTag className={"mb-2 fadein duration-700 delay-[600ms]"}>
						<span>green.growing.garden</span>
					</ProfileTag>
					<ProfileSeparator
						className={"mb-2 zoomin duration-700 delay-[700ms]"}
					/>
				</header>
			</Profile>
			<section className={"space-y-4 flex-1"}>
				{slots.map((slot, index) => {
					const animationDelay = `${800 + index * 100}ms`;

					if (slot.type === "link") {
						return (
							<ProfileSlotButton
								className={
									"group/profile-slot fadein slide-in-from-bottom-5 duration-500 delay-[inherit]"
								}
								style={{ animationDelay }}
								key={slot.id}
								asChild
							>
								<Link href={slot.href} target={"_blank"}>
									<Slot.Root className={"size-6 stroke-2"}>
										{slot.icon}
									</Slot.Root>
									<span className={"flex-1"}>{slot.title}</span>
									<ExternalLinkIcon
										className={
											"text-muted-foreground group-hover/profile-slot:text-primary group-focus-visible/profile-slot:text-primary"
										}
									/>
								</Link>
							</ProfileSlotButton>
						);
					}

					if (slot.type === "collapsible") {
						return (
							<Collapsible key={slot.id}>
								<ProfileSlotButton
									className={
										"group/profile-slot w-full text-left mb-2 fadein slide-in-from-bottom-5 duration-500 delay-[inherit]"
									}
									style={{ animationDelay }}
									asChild
								>
									<CollapsibleTrigger>
										<Slot.Root className={"size-6 stroke-2"}>
											{slot.icon}
										</Slot.Root>
										<span className={"flex-1"}>{slot.title}</span>
										<ArrowRightIcon
											className={
												"transition-transform group-data-open/profile-slot:rotate-180"
											}
										/>
									</CollapsibleTrigger>
								</ProfileSlotButton>

								<CollapsibleContent
									forceMount={true}
									className={
										"presence! duration-500 presence-out:mb-0 data-[state=open]:presence-in data-[state=closed]:presence-out"
									}
								>
									<Slot.Root>{slot.collapsibleContent}</Slot.Root>
								</CollapsibleContent>
							</Collapsible>
						);
					}

					return null;
				})}
			</section>
			<footer className={"mt-12 text-center"}>
				<Copyright copyrightHolder={"Green Growing Garden"} />
			</footer>
		</main>
	);
}
