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
				"w-full max-w-xl min-h-dvh mx-auto px-6 py-12 relative flex flex-col"
			}
		>
			<Profile asChild>
				<header className={"mb-10 text-center"}>
					<ProfileAvatar className={"mb-6"}>
						<ProfileAvatarImage
							width={1000}
							height={1000}
							src={"/avatar.png"}
							alt={""}
						/>
					</ProfileAvatar>
					<ProfileName>
						<h1>Green Growing Garden</h1>
					</ProfileName>
					<ProfileTag className={"mb-2"}>
						<span>green.growing.garden</span>
					</ProfileTag>
					<ProfileSeparator className={"mb-2"} />
				</header>
			</Profile>
			<section className={"space-y-4 flex-1"}>
				{slots.map((slot) => {
					if (slot.type === "link") {
						return (
							<ProfileSlotButton
								className={"group/profile-slot"}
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
								<CollapsibleTrigger asChild>
									<ProfileSlotButton
										className={"group/profile-slot w-full text-left mb-2"}
									>
										<Slot.Root className={"size-6 stroke-2"}>
											{slot.icon}
										</Slot.Root>
										<span className={"flex-1"}>{slot.title}</span>
										<ArrowRightIcon
											className={
												"transition-transform group-data-open/profile-slot:rotate-180"
											}
										/>
									</ProfileSlotButton>
								</CollapsibleTrigger>
								<CollapsibleContent>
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
