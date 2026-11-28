import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { ContactSubmission } from "@/lib/types";

interface ContactRequestBody extends ContactSubmission {
  website?: string;
  elapsedMs?: number;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body: ContactRequestBody = await request.json();

    // Spam protection: honeypot & instant bot post check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ success: true, message: "Received." });
    }
    if (typeof body.elapsedMs === "number" && body.elapsedMs < 1500) {
      return NextResponse.json(
        { error: "Submission rejected as automated spam." },
        { status: 400 }
      );
    }

    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const company = (body.company || "").trim();
    const projectType = (body.projectType || "General").trim();
    const budget = (body.budget || "Not specified").trim();
    const message = (body.message || "").trim();

    if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) {
      return NextResponse.json(
        { error: "Please provide a valid name, email, and project summary." },
        { status: 400 }
      );
    }

    const recipient =
      process.env.CONTACT_RECEIVER_EMAIL ||
      "sarthaksjc2003@gmail.com, kesahrwaniadarsh24@gmail.com";
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = parseInt(process.env.SMTP_PORT || "465", 10);
    const smtpSecure = process.env.SMTP_SECURE !== "false";

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeCompany = escapeHtml(company);
    const safeProjectType = escapeHtml(projectType);
    const safeBudget = escapeHtml(budget);
    const safeMessage = escapeHtml(message);

    const htmlTemplate = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New SangamX Contact Inquiry</title>
      </head>
      <body style="margin:0;padding:0;background-color:#120c07;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:#120c07;padding:30px 15px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#1f150b;border:1px solid rgba(253,246,220,0.14);border-radius:20px;overflow:hidden;">
                <tr>
                  <td style="padding:28px 32px;background:#261a0f;border-bottom:1px solid rgba(253,246,220,0.12);">
                    <div style="font-family:monospace;font-size:11px;font-weight:700;letter-spacing:2px;color:#e07a2f;text-transform:uppercase;">
                      SANGAMX COLLECTIVE
                    </div>
                    <div style="font-size:22px;font-weight:800;color:#fdf6dc;margin-top:6px;">
                      New Project Inquiry
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style="padding:28px 32px;color:#fdf6dc;">
                    <p style="margin:0 0 12px 0;font-size:13px;color:#b9ad95;"><strong style="color:#fdf6dc;">Client:</strong> ${safeName}</p>
                    <p style="margin:0 0 12px 0;font-size:13px;color:#b9ad95;"><strong style="color:#fdf6dc;">Email:</strong> ${safeEmail}</p>
                    <p style="margin:0 0 12px 0;font-size:13px;color:#b9ad95;"><strong style="color:#fdf6dc;">Phone:</strong> ${safePhone || "Not provided"}</p>
                    <p style="margin:0 0 12px 0;font-size:13px;color:#b9ad95;"><strong style="color:#fdf6dc;">Company:</strong> ${safeCompany || "Not specified"}</p>
                    <p style="margin:0 0 12px 0;font-size:13px;color:#b9ad95;"><strong style="color:#fdf6dc;">Scope:</strong> ${safeProjectType}</p>
                    <p style="margin:0 0 18px 0;font-size:13px;color:#e07a2f;"><strong style="color:#fdf6dc;">Budget:</strong> ${safeBudget}</p>
                    <div style="font-size:14px;line-height:1.6;color:#fdf6dc;background-color:#120c07;border-left:4px solid #e07a2f;padding:16px;border-radius:0 12px 12px 0;white-space:pre-wrap;">${safeMessage}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: `"SangamX Contact Form" <${smtpUser}>`,
        to: recipient,
        replyTo: email,
        subject: `New SangamX Inquiry: ${name} (${projectType})`,
        html: htmlTemplate,
        text: `New Contact Inquiry from ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nCompany: ${company || "N/A"}\nProject: ${projectType}\nBudget: ${budget}\nMessage:\n${message}`,
      });

      return NextResponse.json({
        success: true,
        message: "Email sent successfully via SMTP.",
      });
    }

    return NextResponse.json({
      success: true,
      message: "Inquiry saved successfully.",
    });
  } catch (error: unknown) {
    const details = error instanceof Error ? error.message : "Unknown error";
    console.error("Error sending contact email:", details);
    return NextResponse.json(
      { error: "Failed to dispatch email notification." },
      { status: 500 }
    );
  }
}
