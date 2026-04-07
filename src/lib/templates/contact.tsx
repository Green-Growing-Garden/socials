import type React from "react";

const cssBody: React.CSSProperties = {
	backgroundColor: "#f4f4f5",
	fontFamily:
		'-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
	margin: 0,
	padding: 0,
};

const cssPreview: React.CSSProperties = {
	display: "none",
	overflow: "hidden",
	lineHeight: "1px",
	opacity: 0,
	maxHeight: 0,
	maxWidth: 0,
};

const cssOuterTable: React.CSSProperties = {
	backgroundColor: "#f4f4f5",
	padding: "40px 0",
};

const cssContainer: React.CSSProperties = {
	backgroundColor: "#ffffff",
	borderRadius: "8px",
	maxWidth: "560px",
	width: "100%",
	overflow: "hidden",
};

const cssHeader: React.CSSProperties = {
	backgroundColor: "#18181b",
	padding: "20px 24px",
};

const cssHeaderName: React.CSSProperties = {
	color: "#ffffff",
	fontSize: "16px",
	fontWeight: 600,
	margin: 0,
	lineHeight: 1.4,
};

const cssHeaderEmail: React.CSSProperties = {
	color: "#a1a1aa",
	fontSize: "14px",
	margin: "4px 0 0 0",
	lineHeight: 1.4,
};

const cssQuoteCell: React.CSSProperties = {
	padding: "24px",
};

const cssQuoteWrapper: React.CSSProperties = {
	borderLeft: "4px solid #18181b",
	backgroundColor: "#fafafa",
	padding: "8px 16px",
};

const cssQuoteText: React.CSSProperties = {
	color: "#27272a",
	fontSize: "15px",
	lineHeight: 1.6,
	margin: 0,
	whiteSpace: "pre-wrap",
};

const cssFooterCell: React.CSSProperties = {
	padding: "0 24px 24px 24px",
};

const cssDivider: React.CSSProperties = {
	border: "none",
	borderTop: "1px solid #e4e4e7",
	margin: "0 0 16px 0",
};

const cssFooter: React.CSSProperties = {
	color: "#71717a",
	fontSize: "12px",
	margin: 0,
	textAlign: "center",
};

function ContactTemplate(name: string, email: string, message: string) {
	return (
		<html lang={"en"}>
			{/** biome-ignore lint/style/noHeadElement: Mail templates requires head tag */}
			<head>
				<meta charSet={"utf-8"} />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<title>New contact message from {name}</title>
			</head>
			<body style={cssBody}>
				<div style={cssPreview}>New contact message from {name}</div>

				<table
					role={"presentation"}
					cellPadding={0}
					cellSpacing={0}
					width={"100%"}
					style={cssOuterTable}
				>
					<tbody>
						<tr>
							<td align={"center"}>
								<table
									role={"presentation"}
									cellPadding={0}
									cellSpacing={0}
									width={"560"}
									style={cssContainer}
								>
									<tbody>
										<tr>
											<td style={cssHeader}>
												<p style={cssHeaderName}>{name}</p>
												<a style={cssHeaderEmail} href={`mailto:${email}`}>
													{email}
												</a>
											</td>
										</tr>
										<tr>
											<td style={cssQuoteCell}>
												<table
													role={"presentation"}
													cellPadding={0}
													cellSpacing={0}
													width={"100%"}
												>
													<tbody>
														<tr>
															<td style={cssQuoteWrapper}>
																<p style={cssQuoteText}>{message}</p>
															</td>
														</tr>
													</tbody>
												</table>
											</td>
										</tr>

										<tr>
											<td style={cssFooterCell}>
												<hr style={cssDivider} />
												<p style={cssFooter}>
													Sent via the contact form on
													socials.greengrowinggarden.com
												</p>
											</td>
										</tr>
									</tbody>
								</table>
							</td>
						</tr>
					</tbody>
				</table>
			</body>
		</html>
	);
}

export { ContactTemplate };
