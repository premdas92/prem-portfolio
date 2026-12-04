import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Please provide a valid email address."),
  company: z.string().trim().optional(),
  roleType: z.string().trim().optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be under 2000 characters."),
  website: z.string().optional(), // Hidden honeypot field
});

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check the highlighted fields.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, company, roleType, message, website } = parsed.data;

    // Silent honeypot check: if a bot filled the hidden field, return 200 without sending email
    if (website && website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          message: "Thank you for reaching out! I will respond shortly.",
        },
        { status: 200 }
      );
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;

    if (!gmailUser || !gmailPass) {
      console.error("Missing GMAIL_USER or GMAIL_APP_PASSWORD environment variables.");
      return NextResponse.json(
        { ok: false, message: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const subject = `[Portfolio Inquiry] ${roleType || "Opportunity"} — ${name}${
      company ? ` (${company})` : ""
    }`;

    await transporter.sendMail({
      from: `"Prem Kumar Portfolio" <${gmailUser}>`,
      to: gmailUser,
      replyTo: email,
      priority: "high",
      subject,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "Not specified"}`,
        `Role: ${roleType || "Not specified"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1e293b; max-width: 600px; line-height: 1.6;">
          <h2 style="color: #4338ca; margin-bottom: 16px;">New Recruiter Inquiry</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 8px 0; font-weight: 600; width: 110px;">Name:</td>
              <td style="padding: 8px 0;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: 600;">Email:</td>
              <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: 600;">Company:</td>
              <td style="padding: 8px 0;">${escapeHtml(company || "Not specified")}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: 600;">Role:</td>
              <td style="padding: 8px 0;">${escapeHtml(roleType || "Not specified")}</td>
            </tr>
          </table>
          <div style="background: #f1f5f9; padding: 16px; border-radius: 12px; white-space: pre-wrap;">${escapeHtml(message)}</div>
        </div>
      `,
    });

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you for reaching out! I will respond shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Gmail SMTP send error:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Something went wrong while sending your message. Please try again.",
      },
      { status: 500 }
    );
  }
}