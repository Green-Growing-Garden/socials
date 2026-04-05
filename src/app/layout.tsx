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
};

export default function AppLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={cn(inter.variable, inter.className)}>
			<body>{children}</body>
		</html>
	);
}
