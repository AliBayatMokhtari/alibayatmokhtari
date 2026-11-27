import {
  SMTP_FROM,
  SMTP_HOST,
  SMTP_PASS,
  SMTP_PORT,
  SMTP_USER,
} from "$app/env/private";
import nodemailer from "nodemailer";
import type { RequestHandler } from "./$types";

const inquiryTypes = [
  "Job Opportunity",
  "Freelance Project",
  "Consulting",
  "Collaboration",
  "Other",
] as const;
const recipient = "ali.bayatmokhtari96@gmail.com";
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 3;
const MAX_BODY_BYTES = 16_000;
const requestsByAddress = new Map<string, number[]>();

type ContactRequest = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  inquiryType?: unknown;
  message?: unknown;
  website?: unknown;
};

function json(
  data: Record<string, unknown>,
  status = 200,
  extraHeaders: Record<string, string> = {},
) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "POST, OPTIONS",
      "access-control-allow-headers": "content-type",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ]!,
  );
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
}

function isRateLimited(address: string, now = Date.now()) {
  const recent = (requestsByAddress.get(address) ?? []).filter(
    (time) => now - time < WINDOW_MS,
  );
  if (recent.length >= MAX_REQUESTS) {
    requestsByAddress.set(address, recent);
    return true;
  }
  recent.push(now);
  requestsByAddress.set(address, recent);
  if (requestsByAddress.size > 5000) {
    for (const [key, entries] of requestsByAddress) {
      if (entries.every((time) => now - time >= WINDOW_MS))
        requestsByAddress.delete(key);
    }
  }
  return false;
}

export const OPTIONS: RequestHandler = async () =>
  new Response(null, {
    status: 204,
    headers: {
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "POST, OPTIONS",
      "access-control-allow-headers": "content-type",
      "access-control-max-age": "86400",
    },
  });

export const POST: RequestHandler = async (event) => {
  const contentLength = Number(
    event.request.headers.get("content-length") ?? 0,
  );
  if (contentLength > MAX_BODY_BYTES)
    return json({ ok: false, message: "Request is too large." }, 413);
  let rawBody: string;
  let data: ContactRequest;
  try {
    rawBody = await event.request.text();
  } catch {
    return json(
      { ok: false, message: "Unable to read the request body." },
      400,
    );
  }
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES)
    return json({ ok: false, message: "Request is too large." }, 413);
  try {
    data = JSON.parse(rawBody) as ContactRequest;
  } catch {
    return json({ ok: false, message: "Send the request as valid JSON." }, 400);
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return json({ ok: false, message: "Send a valid contact request." }, 400);
  }

  // Quietly accept the honeypot so simple bots do not learn how the form filters them.
  if (typeof data.website === "string" && data.website.trim())
    return json({ ok: true }, 201);

  let address = "unknown";
  try {
    address = event.getClientAddress();
  } catch {
    // Some preview adapters do not expose the remote address; the remaining controls still apply.
  }
  if (isRateLimited(address)) {
    return json(
      {
        ok: false,
        message: "Too many messages. Please wait a few minutes and try again.",
      },
      429,
      {
        "retry-after": String(Math.ceil(WINDOW_MS / 1000)),
      },
    );
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const company = typeof data.company === "string" ? data.company.trim() : "";
  const inquiryType =
    typeof data.inquiryType === "string" ? data.inquiryType : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100)
    errors.name = "Name must be between 2 and 100 characters.";
  if (!isValidEmail(email)) errors.email = "Enter a valid email address.";
  if (company.length > 120)
    errors.company = "Company must be 120 characters or fewer.";
  if (!inquiryTypes.includes(inquiryType as (typeof inquiryTypes)[number]))
    errors.inquiryType = "Choose a supported inquiry type.";
  if (message.length < 10 || message.length > 5000)
    errors.message = "Message must be between 10 and 5,000 characters.";
  if (Object.keys(errors).length)
    return json(
      { ok: false, message: "Please review the highlighted fields.", errors },
      400,
    );

  const host = SMTP_HOST;
  const port = Number(SMTP_PORT || 587);
  const user = SMTP_USER;
  const pass = SMTP_PASS;
  const from = SMTP_FROM || user;
  if (
    !host ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535 ||
    !user ||
    !pass ||
    !from
  ) {
    return json(
      {
        ok: false,
        message:
          "Messages cannot be sent right now. Please email Ali directly.",
      },
      503,
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company || "Not provided");
  const safeType = escapeHtml(inquiryType);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  try {
    await transport.sendMail({
      from,
      to: recipient,
      replyTo: { name, address: email },
      subject: `[Portfolio] ${inquiryType} from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "Not provided"}\nInquiry type: ${inquiryType}\n\n${message}`,
      html: `<h2>New portfolio inquiry</h2><p><strong>Name:</strong> ${safeName}<br><strong>Email:</strong> ${safeEmail}<br><strong>Company:</strong> ${safeCompany}<br><strong>Type:</strong> ${safeType}</p><p>${safeMessage}</p>`,
    });
  } catch {
    return json(
      {
        ok: false,
        message:
          "Your message could not be delivered. Please try again or email Ali directly.",
      },
      502,
    );
  } finally {
    transport.close();
  }

  return json({ ok: true, message: "Your message has been sent." }, 201);
};
