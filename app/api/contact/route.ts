import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(str: string): string {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const rawName = typeof body.name === "string" ? body.name.trim() : "";
        const rawEmail = typeof body.email === "string" ? body.email.trim() : "";
        const rawMessage = typeof body.message === "string" ? body.message.trim() : "";

        if (!rawName || !rawEmail || !rawMessage) {
            return NextResponse.json(
                { error: "Please complete all fields before sending." },
                { status: 400 }
            );
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(rawEmail) || rawEmail.length > 200) {
            return NextResponse.json(
                { error: "Please provide a valid email address." },
                { status: 400 }
            );
        }

        if (rawName.length > 100) {
            return NextResponse.json(
                { error: "Name must be under 100 characters." },
                { status: 400 }
            );
        }

        if (rawMessage.length > 3000) {
            return NextResponse.json(
                { error: "Message must be under 3000 characters." },
                { status: 400 }
            );
        }

        const safeName = escapeHtml(rawName);
        const headerName = rawName.replace(/[\r\n]+/g, " ");
        const safeEmail = escapeHtml(rawEmail);
        const safeMessage = escapeHtml(rawMessage).replace(/\n/g, "<br />");
        const recipientEmail =
            process.env.CONTACT_RECIPIENT_EMAIL || "biosstyle909@gmail.com";

        const { data, error } = await resend.emails.send({
            from: "Flames Calculator <no-reply@flamecalculator.in>",
            to: [recipientEmail],
            replyTo: rawEmail,
            subject: `New contact form message from ${headerName}`,
            text: `Name: ${rawName}\nEmail: ${rawEmail}\n\nMessage:\n${rawMessage}`,
            html: `
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
        });

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json({ success: true, id: data?.id });
    } catch (error) {
        return NextResponse.json(
            { error: error instanceof Error ? error.message : "Unexpected error" },
            { status: 500 }
        );
    }
}

