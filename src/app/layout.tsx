import type { Metadata } from "next";
import "@/styles/globals.css";
import type React from "react";

export const metadata: Metadata = {
	title: "Green Growing Garden - Socials",
	description:
		"Green Growing Garden – find all our social media profiles and get in touch with us.",
};

export default function AppLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
