/**
 * Shared /api/subscribe logic — runtime-agnostic.
 *
 * Imported by BOTH hosting adapters so the two cannot drift:
 *   app/api/subscribe/route.ts  — Next.js route handler (Vercel)
 *   functions/api/subscribe.ts  — Cloudflare Pages Function (Workers)
 *
 * Uses only Web-standard APIs (Request, Response, fetch, Date, console) and
 * relative imports — no Node built-ins, no Next.js imports, no "@/" alias —
 * so it bundles and runs unchanged under Next and under wrangler/esbuild.
 *
 * Env vars (Vercel: process.env; Cloudflare: context.env):
 *   BREVO_API_KEY             — Brevo master API key
 *   BREVO_DX_PENDING_LIST_ID  — numeric ID of the DX pending list
 */

import {
  MAGNETS,
  VISA_EMAIL_DETAILS,
  buildMagnetEmailHtml,
  buildMagnetEmailText,
  EMAIL_SENDER,
  EMAIL_REPLY_TO,
} from "./magnets";
import type { VisaContext } from "./magnets";

export type SubscribeEnv = {
  // Index signature so process.env (Vercel) and context.env (Cloudflare)
  // are both assignable without casts.
  readonly [key: string]: unknown;
  BREVO_API_KEY?: string;
  BREVO_DX_PENDING_LIST_ID?: string;
};

/**
 * Unified Brevo subscribe endpoint.
 *
 * Flow:
 *  - Client posts { email, sourcePage, sourceType, firstMagnet?, visaRoute?,
 *    visaRouteName?, visaAnswers? }
 *  - We add the contact to the DX PENDING list with full attributes.
 *  - We immediately send the magnet delivery email via Brevo's
 *    transactional /v3/smtp/email endpoint (inline HTML, looked up from
 *    the MAGNETS config). No Brevo Automations or templates are used —
 *    the email body is version-controlled in ./magnets.ts.
 *
 * Note: we skip double-opt-in. The lead magnet IS the consent — they
 * typed their email to get the PDF. A weekly newsletter will run as a
 * separate marketing campaign, and every email has an unsubscribe link.
 *
 * Contact attributes used:
 *   SOURCE_PAGE   — e.g. "/guides/internet-and-vpn", "/visa-checker"
 *   SOURCE_TYPE   — "inline-cta" | "footer" | "exit-intent" | "magnet-cta" | "visa-checker"
 *   SITE          — "dubaiexpat"
 *   CITY          — "dubai"
 *   FIRST_MAGNET  — e.g. "dx-relocation-checklist" (optional)
 *   GUIDE_TOPIC   — e.g. "relocation", "tax", "pension", "cost-of-living",
 *                   "visa-checker", "general" (enables topic-based segmentation)
 *   SUBSCRIBED_AT — ISO timestamp
 *
 * Visa Checker attributes (only set when sourceType === "visa-checker"):
 *   VISA_ROUTE      — machine code: "golden" | "green" | "freelance" |
 *                     "employment" | "retirement" | "explore"
 *   VISA_ROUTE_NAME — display name: "Golden Visa (10 years)", etc.
 *   VISA_REASON     — user's stated reason for moving
 *   VISA_SALARY     — user's salary band
 *   VISA_QUAL       — highest qualification
 *   VISA_PROPERTY_2M — AED 2m property status
 *   VISA_FREELANCE  — working situation
 *   VISA_AGE        — age band
 *   VISA_SPONSOR    — existing sponsor status
 *   VISA_FAMILY     — family configuration
 *
 * IMPORTANT: Brevo does NOT auto-create contact attributes. Any attribute
 * written via POST /v3/contacts that isn't already declared in the schema
 * is silently dropped. All attributes used here (including the VISA_*
 * fields) have been pre-declared in Brevo as type "text" via
 * POST /v3/contacts/attributes/normal/{NAME}.
 */

type VisaAnswers = {
  reason?: string;
  salary?: string;
  qualification?: string;
  property_2m?: string;
  freelance?: string;
  age?: string;
  sponsor?: string;
  family?: string;
};

/* ── Brevo attribute pre-declaration ──────────────────────
 * Brevo silently drops attributes not pre-declared in the schema.
 * We ensure GUIDE_TOPIC exists on every cold start (idempotent).
 */
let _attrsDeclared = false;
async function ensureBrevoAttributes(apiKey: string) {
  if (_attrsDeclared) return;
  const attrs = ["GUIDE_TOPIC"];
  for (const name of attrs) {
    try {
      await fetch(
        `https://api.brevo.com/v3/contacts/attributes/normal/${name}`,
        {
          method: "POST",
          headers: {
            "api-key": apiKey,
            "Content-Type": "application/json",
            accept: "application/json",
          },
          body: JSON.stringify({ type: "text" }),
        }
      );
    } catch {
      // Non-critical — attribute may already exist
    }
  }
  _attrsDeclared = true;
}

/**
 * Handle POST /api/subscribe. Takes the Web-standard Request and returns a
 * Web-standard Response, so status codes, JSON bodies and headers are the
 * same whichever host calls it.
 *
 * @param request  the incoming Request (Next route handler or CF Pages Function)
 * @param env      env-var bag (Vercel: process.env; Cloudflare: context.env)
 */
export async function handleSubscribe(
  request: Request,
  env: SubscribeEnv
): Promise<Response> {
  try {
    const body = await request.json().catch(() => ({}));
    const {
      email,
      sourcePage,
      sourceType,
      firstMagnet,
      guideTopic,
      visaRoute,
      visaRouteName,
      visaAnswers,
    }: {
      email?: string;
      sourcePage?: string;
      sourceType?: string;
      firstMagnet?: string;
      guideTopic?: string;
      visaRoute?: string;
      visaRouteName?: string;
      visaAnswers?: VisaAnswers;
    } = body;

    if (!email || !email.includes("@")) {
      return Response.json({ error: "Invalid email" }, { status: 400 });
    }

    const apiKey = env.BREVO_API_KEY;
    const pendingListId = Number(env.BREVO_DX_PENDING_LIST_ID || 0);

    if (!apiKey || !pendingListId) {
      // Hard fail. This used to return 200 {ok:true}: the form showed a
      // success message while the subscriber was silently discarded, and the
      // only evidence was a log line nobody reads. A 500 makes the form show
      // an error and makes the failure visible to uptime monitoring.
      // (Plumbing audit 2026-08-06, finding A3.)
      console.error(
        "[subscribe] CONFIG_ERROR: Brevo env missing — subscriber discarded.",
        `BREVO_API_KEY=${apiKey ? "set" : "MISSING"}`,
        `BREVO_DX_PENDING_LIST_ID=${pendingListId ? "set" : "MISSING"}`
      );
      return Response.json(
        {
          error: "Something went wrong. Please try again.",
          code: "CONFIG_ERROR",
        },
        { status: 500 }
      );
    }

    // Ensure new attributes exist in Brevo schema (idempotent, cached).
    await ensureBrevoAttributes(apiKey);

    // Resolve guide topic: visa-checker gets its own topic, otherwise
    // use what the client sent or fall back to "relocation" (default guide).
    const resolvedTopic =
      sourceType === "visa-checker"
        ? "visa-checker"
        : guideTopic || "relocation";

    // Base attributes written on every subscribe.
    const attributes: Record<string, string> = {
      SOURCE_PAGE: sourcePage || "unknown",
      SOURCE_TYPE: sourceType || "inline-cta",
      SITE: "dubaiexpat",
      CITY: "dubai",
      FIRST_MAGNET: firstMagnet || "",
      GUIDE_TOPIC: resolvedTopic,
      SUBSCRIBED_AT: new Date().toISOString(),
    };

    // Visa checker enrichment — only written when the submission came
    // from the visa-checker tool. Enables targeted follow-up emails per
    // visa route (Golden, Green, Freelance, Employment, Retirement, Explore).
    if (visaRoute) {
      attributes.VISA_ROUTE = visaRoute;
    }
    if (visaRouteName) {
      attributes.VISA_ROUTE_NAME = visaRouteName;
    }
    if (visaAnswers && typeof visaAnswers === "object") {
      if (visaAnswers.reason) attributes.VISA_REASON = visaAnswers.reason;
      if (visaAnswers.salary) attributes.VISA_SALARY = visaAnswers.salary;
      if (visaAnswers.qualification)
        attributes.VISA_QUAL = visaAnswers.qualification;
      if (visaAnswers.property_2m)
        attributes.VISA_PROPERTY_2M = visaAnswers.property_2m;
      if (visaAnswers.freelance)
        attributes.VISA_FREELANCE = visaAnswers.freelance;
      if (visaAnswers.age) attributes.VISA_AGE = visaAnswers.age;
      if (visaAnswers.sponsor) attributes.VISA_SPONSOR = visaAnswers.sponsor;
      if (visaAnswers.family) attributes.VISA_FAMILY = visaAnswers.family;
    }

    const res = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        email,
        listIds: [pendingListId],
        updateEnabled: true,
        attributes,
      }),
    });

    // Brevo returns 201 on create and 204 on update. With updateEnabled:true
    // there is no "contact already exists" 400 to forgive, so any non-2xx is
    // real — including a 401 from a rotated/revoked key. The old condition
    // excused 400s (contradicting its own comment) and, worse, only logged
    // before carrying on to return ok:true, so a Brevo 4xx was reported to
    // the user as success. (Plumbing audit 2026-08-06, finding A3.)
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error(
        "[subscribe] BREVO_CONTACT_FAILED:",
        res.status,
        errText.slice(0, 500)
      );
      return Response.json(
        {
          error: "Something went wrong. Please try again.",
          code: "BREVO_CONTACT_FAILED",
        },
        { status: 502 }
      );
    }

    // Magnet delivery — look up the magnet by slug and send the email
    // inline via Brevo's transactional endpoint. This is the ONLY email
    // the user receives from this endpoint. No Automations, no DOI.
    //
    // When the submission came from the visa checker, we enrich the email
    // with the personalised visa recommendation (route name, summary,
    // next steps) so the subscriber gets their result in their inbox too.
    const magnetKey = firstMagnet || "dx-relocation-checklist";
    const magnet = MAGNETS[magnetKey];
    if (magnet) {
      try {
        // Build visa context for visa-checker submissions
        let visaCtx: VisaContext | undefined;
        if (visaRoute && visaRouteName) {
          const details = VISA_EMAIL_DETAILS[visaRoute];
          if (details) {
            visaCtx = {
              routeName: visaRouteName,
              summary: details.summary,
              nextSteps: details.nextSteps,
            };
          }
        }

        // Personalise the subject line for visa-checker submissions
        const emailSubject = visaCtx
          ? `Your visa result: ${visaRouteName} — plus your Relocation Checklist`
          : magnet.subject;

        const emailRes = await fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: {
            "api-key": apiKey,
            "Content-Type": "application/json",
            accept: "application/json",
          },
          body: JSON.stringify({
            sender: EMAIL_SENDER,
            replyTo: EMAIL_REPLY_TO,
            to: [{ email }],
            subject: emailSubject,
            htmlContent: buildMagnetEmailHtml(magnet, visaCtx, magnetKey),
            textContent: buildMagnetEmailText(magnet, visaCtx, magnetKey),
            tags: ["magnet-delivery", magnetKey],
            // List-Unsubscribe is Yahoo's strongest signal for "this
            // is legitimate transactional/opt-in email" — without it,
            // Yahoo aggressively spam-routes new-sender domains. RFC
            // 2369 mailto: form works with all major receivers.
            headers: {
              "List-Unsubscribe": `<mailto:unsubscribe@dubaiexpat.co.uk?subject=unsubscribe%20${encodeURIComponent(email)}>`,
            },
            // Attach the PDF so delivery doesn't depend on Brevo's
            // wrapped link working — confirmed working on Gmail. Yahoo
            // strips attachments when emails land in its spam folder,
            // so List-Unsubscribe (above) does the heavier lifting for
            // Yahoo placement. Using apex URL (no www) so Brevo's
            // fetcher avoids the 301 redirect — belt and braces.
            attachment: [
              {
                url: `https://www.dubaiexpat.co.uk${magnet.pdfPath}`,
                name: `${magnet.pdfPath.split("/").pop()}`,
              },
            ],
          }),
        });
        if (!emailRes.ok) {
          const errText = await emailRes.text().catch(() => "");
          // Detail stays server-side: Brevo error bodies can echo request
          // content and auth state, and this response reaches the browser.
          console.error(
            "[subscribe] BREVO_SEND_FAILED:",
            emailRes.status,
            errText.slice(0, 500)
          );
          // Surface as 502 so monitoring catches it. Contact already
          // upserted above, so include contactCreated:true to keep the
          // form UX clean. Pattern: SHARED/lessons.md 2026-06-21.
          return Response.json(
            {
              error: "Subscribed but magnet delivery failed — we will retry.",
              code: "BREVO_SEND_FAILED",
              contactCreated: true,
            },
            { status: 502 }
          );
        }
      } catch (emailErr) {
        console.error("[subscribe] BREVO_SEND_EXCEPTION:", emailErr);
        return Response.json(
          {
            error: "Subscribed but magnet delivery failed — we will retry.",
            code: "BREVO_SEND_EXCEPTION",
            contactCreated: true,
          },
          { status: 502 }
        );
      }
    } else {
      // Unknown magnet slug — caller bug. Return 400 with structured
      // detail so the form-builder sees it; previously this was a silent
      // warn + ok:true that took a Brevo dashboard inspection to detect.
      console.error(
        `[subscribe] UNKNOWN_MAGNET_SLUG: ${magnetKey}. Email not sent.`
      );
      return Response.json(
        {
          error: "Something went wrong. Please try again.",
          code: "UNKNOWN_MAGNET_SLUG",
          contactCreated: true,
        },
        { status: 400 }
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    // Bug-class catch: bubble to 500 instead of returning ok:true.
    // The previous ok:true was actively deceptive — programmer errors
    // and network failures looked successful to the caller. See
    // SHARED/lessons.md 2026-06-21.
    // The message itself stays in the log; it can contain internals.
    console.error("[subscribe] UNHANDLED:", error);
    return Response.json(
      { error: "Something went wrong. Please try again.", code: "UNHANDLED" },
      { status: 500 }
    );
  }
}
