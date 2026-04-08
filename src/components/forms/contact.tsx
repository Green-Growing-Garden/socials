"use client";

import { useForm } from "@tanstack/react-form";
import {
	ArrowRightIcon,
	CircleAlertIcon,
	CircleCheckIcon,
	MailIcon,
	SendIcon,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { z } from "zod";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
	CardAction,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactAction } from "@/lib/actions/contact";

function ContactFormSuccessAlert() {
	return (
		<Alert>
			<CircleCheckIcon />
			<AlertTitle>Message sent successfully!</AlertTitle>
			<AlertDescription>
				Thank you for reaching out. We&apos;ll get back to you as soon as
				possible.
			</AlertDescription>
		</Alert>
	);
}

function ContactFormErrorAlert() {
	return (
		<Alert variant={"destructive"}>
			<CircleAlertIcon />
			<AlertTitle>There was an error sending your message...</AlertTitle>
			<AlertDescription>
				Please try again later or contact us directly via email.
			</AlertDescription>
		</Alert>
	);
}

const formSchema = z.object({
	name: z.string().nonempty(),
	email: z.email().nonempty(),
	message: z.string().nonempty(),
});

function ContactFormCardContent() {
	const [formSubmitSuccess, setFormSubmitSuccess] = React.useState<
		boolean | undefined
	>(undefined);

	const form = useForm({
		defaultValues: {
			name: "",
			email: "",
			message: "",
		},
		validators: {
			onSubmit: formSchema,
			onChange: formSchema,
		},
		onSubmit: async ({ value }) => {
			onSubmitHandler(value);
		},
	});

	function onSubmitHandler({
		name,
		email,
		message,
	}: z.infer<typeof formSchema>) {
		React.startTransition(async () => {
			const { success } = await contactAction(name, email, message);

			if (success) {
				form.resetField("message");
			}

			setFormSubmitSuccess(success);
		});
	}

	return (
		<>
			<CardHeader>
				<CardTitle className={"text-xl"}>Send us a message</CardTitle>
				<CardAction>
					<Button variant={"ghost"} size={"icon-sm"} asChild>
						<Link href={"mailto:contact@greengrowinggarden.com"}>
							<MailIcon />
						</Link>
					</Button>
				</CardAction>
			</CardHeader>
			{formSubmitSuccess === true && (
				<>
					<CardContent>
						<ContactFormSuccessAlert />
					</CardContent>
					<CardFooter>
						<Field orientation={"horizontal"}>
							<Button
								className={"ml-auto"}
								variant={"ghost"}
								onClick={() => setFormSubmitSuccess(undefined)}
							>
								Send another message <ArrowRightIcon />
							</Button>
						</Field>
					</CardFooter>
				</>
			)}
			{formSubmitSuccess === false && (
				<>
					<CardContent>
						<ContactFormErrorAlert />
					</CardContent>
					<CardFooter>
						<Field orientation={"horizontal"}>
							<Button
								className={"ml-auto text-destructive"}
								variant={"ghost"}
								onClick={() => setFormSubmitSuccess(undefined)}
							>
								Try again <ArrowRightIcon />
							</Button>
						</Field>
					</CardFooter>
				</>
			)}
			{formSubmitSuccess === undefined && (
				<>
					<CardContent>
						<form
							id={"contact-form"}
							onSubmit={(e) => {
								e.preventDefault();
								form.handleSubmit().then();
							}}
						>
							<FieldGroup className={"gap-4"}>
								<form.Field name={"name"}>
									{(fieldApi) => {
										const isInvalid =
											fieldApi.state.meta.isTouched &&
											!fieldApi.state.meta.isValid;
										return (
											<Field data-invalid={isInvalid}>
												<Input
													id={fieldApi.name}
													name={fieldApi.name}
													value={fieldApi.state.value}
													onBlur={fieldApi.handleBlur}
													onChange={(e) =>
														fieldApi.handleChange(e.target.value)
													}
													aria-invalid={isInvalid}
													placeholder={"Your name"}
													autoComplete={"off"}
												/>
											</Field>
										);
									}}
								</form.Field>
								<form.Field name={"email"}>
									{(fieldApi) => {
										const isInvalid =
											fieldApi.state.meta.isTouched &&
											!fieldApi.state.meta.isValid;
										return (
											<Field data-invalid={isInvalid}>
												<Input
													id={fieldApi.name}
													name={fieldApi.name}
													type={"email"}
													value={fieldApi.state.value}
													onBlur={fieldApi.handleBlur}
													onChange={(e) =>
														fieldApi.handleChange(e.target.value)
													}
													aria-invalid={isInvalid}
													placeholder={"Your email"}
													autoComplete={"email"}
												/>
											</Field>
										);
									}}
								</form.Field>
								<form.Field name={"message"}>
									{(fieldApi) => {
										const isInvalid =
											fieldApi.state.meta.isTouched &&
											!fieldApi.state.meta.isValid;
										return (
											<Field data-invalid={isInvalid}>
												<Textarea
													id={fieldApi.name}
													name={fieldApi.name}
													className={"min-h-24"}
													value={fieldApi.state.value}
													onBlur={fieldApi.handleBlur}
													onChange={(e) =>
														fieldApi.handleChange(e.target.value)
													}
													aria-invalid={isInvalid}
													placeholder={"Your message"}
													autoComplete={"off"}
												/>
											</Field>
										);
									}}
								</form.Field>
							</FieldGroup>
						</form>
					</CardContent>
					<CardFooter>
						<Field orientation={"horizontal"}>
							<Button
								className={"ml-auto"}
								variant={"primary"}
								type={"submit"}
								form={"contact-form"}
							>
								Send Message
								<SendIcon className={"text-primary-foreground size-4"} />
							</Button>
						</Field>
					</CardFooter>
				</>
			)}
		</>
	);
}

export { ContactFormCardContent };
