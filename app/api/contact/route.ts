import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
    try {
        const { name, email, message } = await request.json();

        if (!name || !email || !message) {
            return NextResponse.json(
                { error: "Please complete all fields before sending." },
                { status: 400 }
            );
        }

        const { data, error } = await resend.emails.send({
            from: "Flames Calculator <no-reply@flamecalculator.in>",
            to: ["danishk9770@gmail.com"],
            replyTo: email,
            subject: `New contact form message from ${name}`,
            html: `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br />")}</p>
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
