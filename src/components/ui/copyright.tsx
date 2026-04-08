"use client";

import type React from "react";
import { cn } from "@/lib/utils";

function Copyright({
	copyrightHolder,
	className,
	...props
}: React.ComponentProps<"p"> & { copyrightHolder: string }) {
	const copyrightYear = new Date().getFullYear();
	return (
		<p className={cn("text-sm text-muted-foreground", className)} {...props}>
			Copyright © {copyrightYear} {copyrightHolder}
		</p>
	);
}

export { Copyright };
