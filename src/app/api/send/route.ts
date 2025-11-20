import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, phone, message } = body;

        // Check if API key is present
        if (!process.env.RESEND_API_KEY) {
            console.log("Resend API Key missing, mocking success");
            return NextResponse.json({ success: true, message: "Mock success" });
        }

        const data = await resend.emails.send({
            from: "Family Vet Clinic <onboarding@resend.dev>",
            to: ["delivered@resend.dev"], // Replace with actual recipient
            subject: `New Appointment Request from ${name}`,
            html: `
        <h1>New Appointment Request</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
        });

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error });
    }
}
