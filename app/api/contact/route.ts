import { NextResponse } from "next/server";

const RECIPIENT_EMAIL = "vhaniemorcilla4785@gmail.com";
const SENDER_EMAIL = "Jhoverne Morcilla <website@jhoverneportfolio.com>";

function escapeHtml(value: string) {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
	let payload: unknown;

	try {
		payload = await request.json();
	} catch {
		return NextResponse.json({ error: "Please submit a valid message." }, { status: 400 });
	}

	if (typeof payload !== "object" || payload === null) {
		return NextResponse.json({ error: "Please submit a valid message." }, { status: 400 });
	}

	const body = payload as Record<string, unknown>;
	// Quietly accept bot submissions caught by the hidden honeypot field.
	if (typeof body.website === "string" && body.website.trim().length > 0) {
		return NextResponse.json({ message: "Your message has been sent successfully." });
	}

	const name = typeof body.name === "string" ? body.name.trim() : "";
	const email = typeof body.email === "string" ? body.email.trim() : "";
	const message = typeof body.message === "string" ? body.message.trim() : "";

	if (!name || !email || !message) {
		return NextResponse.json({ error: "Please complete all fields before sending." }, { status: 400 });
	}
	if (name.length > 100 || /[\r\n]/.test(name)) {
		return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
	}
	if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
	}
	if (message.length > 5000) {
		return NextResponse.json({ error: "Your message is too long. Please keep it under 5,000 characters." }, { status: 400 });
	}

	const apiKey = process.env.RESEND_API_KEY;
	if (!apiKey) {
		return NextResponse.json(
			{ error: "The contact form is not configured yet. Please email me directly instead." },
			{ status: 503 },
		);
	}

	const safeName = escapeHtml(name);
	const safeEmail = escapeHtml(email);
	const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");
	const subjectName = name.replace(/[\r\n]+/g, " ").slice(0, 100);

	try {
		const resendResponse = await fetch("https://api.resend.com/emails", {
			method: "POST",
			headers: {
				Authorization: "Bearer " + apiKey,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				from: SENDER_EMAIL,
				to: [RECIPIENT_EMAIL],
				reply_to: email,
				subject: "Portfolio message from " + subjectName,
				text: ["Name: " + name, "Email: " + email, "", "Message:", message].join("\n"),
				html: "<h2>New portfolio message</h2><p><strong>Name:</strong> " + safeName + "</p><p><strong>Email:</strong> " + safeEmail + "</p><p><strong>Message:</strong></p><p>" + safeMessage + "</p>",
			}),
			cache: "no-store",
		});

		if (!resendResponse.ok) {
			return NextResponse.json(
				{ error: "The email service could not send your message. Please try again later or email me directly." },
				{ status: 502 },
			);
		}

		return NextResponse.json({ message: "Thanks! Your message has been sent successfully." });
	} catch {
		return NextResponse.json(
			{ error: "The email service is temporarily unavailable. Please try again later or email me directly." },
			{ status: 502 },
		);
	}
}
