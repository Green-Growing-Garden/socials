import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
	return (
		<div
			className={
				"w-full max-w-xl min-h-dvh mx-auto px-6 py-12 relative flex flex-col items-center justify-center text-center"
			}
		>
			<h2
				className={
					"text-6xl text-foreground font-bold fadein slide-in-from-bottom-5 duration-700 delay-[300ms]"
				}
			>
				404
			</h2>
			<h1
				className={
					"mb-2 bg-linear-to-br from-primary to-secondary bg-clip-text text-4xl text-transparent leading-12 font-bold fadein slide-in-from-bottom-5 duration-700 delay-[400ms]"
				}
			>
				Oops! Page Not Found
			</h1>
			<p
				className={
					"mb-6 text-muted-foreground fadein slide-in-from-bottom-5 duration-700 delay-[500ms]"
				}
			>
				Sorry, the page you are looking for cannot be found. Please check the
				URL or go back to the homepage.
			</p>
			<Button
				className={"fadein slide-in-from-bottom-5 duration-700 delay-[600ms]"}
				variant={"primary"}
				size={"lg"}
				asChild
			>
				<Link href={"/"}>Back to home</Link>
			</Button>
		</div>
	);
}
