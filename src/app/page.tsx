import {
	Profile,
	ProfileAvatar,
	ProfileAvatarImage,
	ProfileName,
	ProfileSeparator,
	ProfileTag,
} from "@/components/ui/profile";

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
		</main>
	);
}
