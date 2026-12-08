
const esc = (v: unknown): string =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));

/**
 * Shared /api/contact logic — runtime-agnostic.
 *
 * Imported by BOTH hosting adapters so the two cannot drift:
 *   app/api/contact/route.ts  — Next.js route handler (Vercel)
 *   functions/api/contact.ts  — Cloudflare Pages Function (Workers)
 *
 * Web-standard APIs only (Request, Response, fetch). Behaviour, status codes
 * and JSON bodies are unchanged from the original route handler.
 *
 * Env vars (Vercel: process.env; Cloudflare: context.env):
 *   BREVO_API_KEY — Brevo master API key
 */

export type ContactEnv = {
  // Index signature so process.env (Vercel) and context.env (Cloudflare)
  // are both assignable without casts.
  readonly [key: string]: unknown;
  BREVO_API_KEY?: string;
};

export async function handleContact(
  request: Request,
  env: ContactEnv
): Promise<Response> {
  try {
    const { name, email, subject, message } = await request.json();

    if (!email || !email.includes("@") || !name || !message) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    const apiKey = env.BREVO_API_KEY;
    if (!apiKey) {
      console.error("BREVO_API_KEY not set");
      return Response.json({ error: "Server configuration error" }, { status: 500 });
    }

    // Send transactional email via Brevo
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sender: { name: "Dubai Expat Contact Form", email: "partnerships@dubaiexpat.co.uk" },
        to: [{ email: "partnerships@dubaiexpat.co.uk", name: "Dubai Expat" }],
        replyTo: { email, name },
        subject: `[Contact Form] ${subject}: ${name}`,
        htmlContent: `
          <h2>New Contact Form Submission</h2>
          <table style="border-collapse:collapse;width:100%;max-width:600px;">
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Name</td><td style="padding:8px;border:1px solid #ddd;">${esc(name)}</td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Email</td><td style="padding:8px;border:1px solid #ddd;"><a href="mailto:${esc(email)}">${esc(email)}</a></td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Subject</td><td style="padding:8px;border:1px solid #ddd;">${esc(subject)}</td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;vertical-align:top;">Message</td><td style="padding:8px;border:1px solid #ddd;white-space:pre-wrap;">${esc(message)}</td></tr>
          </table>
        `,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Brevo email error:", err);
      return Response.json({ error: "Failed to send message" }, { status: 500 });
    }

    // Also add the contact to Brevo as a subscriber
    await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        listIds: [3],
        updateEnabled: true,
        attributes: { FIRSTNAME: name, SOURCE: "contact_form" },
      }),
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
