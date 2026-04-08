import type { Metadata } from "next";
import "@/styles/globals.css";
import { Inter } from "next/font/google";
import type React from "react";
import { cn } from "@/lib/utils";

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
});

export const metadata: Metadata = {
	title: "Green Growing Garden - Socials",
	description:
		"Green Growing Garden – find all our social media profiles and get in touch with us.",
	authors: [
		{
			name: "Green Growing Garden",
			url: "https://github.com/Green-Growing-Garden",
		},
		{
			name: "Salliii",
			url: "https://github.com/Salliii",
		},
	],
	keywords: [
		"Green Growing Garden",
		"green.growing.garden",
		"greengrowinggarden",
		"garden",
		"garden project",
		"gardening",
		"safe space",
		"cozy safe space",
		"socials",
		"links",
		"socials.greengrowinggarden.com",
	],
	creator: "Green Growing Garden",
	publisher: "Green Growing Garden",
	metadataBase: "https://socials.greengrowinggarden.com",
	icons: "/favicon.ico",
	openGraph: {
		title: "Green Growing Garden - Socials",
		description:
			"Green Growing Garden – find all our social media profiles and get in touch with us.",
		url: "https://socials.greengrowinggarden.com",
		type: "website",
		siteName: "Green Growing Garden - Socials",
	},
	twitter: {
		title: "Green Growing Garden - Socials",
		description:
			"Green Growing Garden – find all our social media profiles and get in touch with us.",
	},
};

export default function AppLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={cn(inter.variable, inter.className)}>
			<head>
				<script type={"application/ld+json"}>
					{JSON.stringify({
						"@context": "https://schema.org",
						"@type": "WebSite",
						name: "Green Growing Garden - Socials",
						alternateName: [
							"Green Growing Garden - Socials",
							"GGG - Socials",
							"Green Growing Garden Socials",
							"GGG Socials",
							"Green Growing Garden",
							"GGG",
							"Socials",
						],
						url: "https://socials.greengrowinggarden.com",
					})}
				</script>
			</head>
			<body>
				{children}
				<div
					className={
						"absolute inset-0 bg-linear-to-br from-primary/10 via-background to-secondary/10"
					}
				/>
				<div
					className={
						"absolute aspect-square size-[30vw] top-[10%] left-[15%] bg-primary/10 rounded-full blur-[100px]"
					}
				/>
				<div
					className={
						"absolute aspect-square size-[25vw] bottom-[20%] right-[15%] bg-secondary/10 rounded-full blur-[100px]"
					}
				/>
			</body>
		</html>
	);
}
