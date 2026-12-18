import { NextResponse } from "next/server";
import { Resend } from "resend";
import { BOT_REFUSAL, looksLikeBot } from "@/lib/botcheck";
import { productById } from "@/lib/catalog";
import { formatCents } from "@/lib/money";
import { rateLimited } from "@/lib/rate-limit";
import { clientIp, isSameOrigin, readJson } from "@/lib/request";

// One endpoint for the three forms: pickup orders, catering requests and supplier applications.
// Until RESEND_API_KEY and INQUIRY_TO are set in Vercel, it validates and answers in demo mode without sending anything.

type Kind = "pickup" | "catering" | "supplier";

const KINDS: Record<Kind, { subject: string; fields: Record<string, { label: string; max: number; required?: boolean }> }> = {
  pickup: {
    subject: "Pickup order",
    fields: {
      name: { label: "Name", max: 120, required: true },
      email: { label: "Email", max: 200, required: true },
      phone: { label: "Phone", max: 40, required: true },
      pickupDate: { label: "Pickup day", max: 40, required: true },
      pickupTime: { label: "Pickup time", max: 40, required: true },
      notes: { label: "Notes", max: 1500 },
    },
  },
  catering: {
    subject: "Catering request",
    fields: {
      name: { label: "Name", max: 120, required: true },
      email: { label: "Email", max: 200, required: true },
      phone: { label: "Phone", max: 40 },
      eventDate: { label: "Event date", max: 40, required: true },
      guests: { label: "Guests", max: 10, required: true },
      service: { label: "Looking for", max: 80, required: true },
      pickupOrDropoff: { label: "Pickup or drop-off", max: 40 },
      notes: { label: "Details", max: 3000 },
    },
  },
  supplier: {
    subject: "Supplier application",
    fields: {
      business: { label: "Business", max: 160, required: true },
      name: { label: "Contact name", max: 120, required: true },
      email: { label: "Email", max: 200, required: true },
      phone: { label: "Phone", max: 40 },
      location: { label: "Where you're based", max: 120, required: true },
      category: { label: "Category", max: 80, required: true },
      products: { label: "What you make", max: 3000, required: true },
      link: { label: "Website or social", max: 300 },
    },
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (await looksLikeBot()) return NextResponse.json({ error: BOT_REFUSAL }, { status: 403 });
  const body = await readJson(req, 20_000);
  if (!body) return NextResponse.json({ error: "Bad request" }, { status: 400 });

  // Honeypot: real people never fill this hidden field.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const kind = body.kind as Kind;
  const spec = KINDS[kind];
  if (!spec) return NextResponse.json({ error: "Unknown form" }, { status: 400 });

  const values: Record<string, string> = {};
  for (const [key, f] of Object.entries(spec.fields)) {
    const raw = typeof body[key] === "string" ? (body[key] as string).trim() : "";
    if (f.required && !raw) return NextResponse.json({ error: `${f.label} is required.` }, { status: 400 });
    if (raw.length > f.max) return NextResponse.json({ error: `${f.label} is too long.` }, { status: 400 });
    values[key] = raw;
  }
  if (!EMAIL_RE.test(values.email)) return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });

  const ip = clientIp(req);
  if (rateLimited(`ip:${ip}`, 10) || rateLimited(`email:${values.email.toLowerCase()}`, 5)) {
    return NextResponse.json({ error: "Too many requests. Please email us directly." }, { status: 429 });
  }

  // Pickup orders: the server rebuilds the order from the catalog. Client prices are never trusted.
  let orderLines: { name: string; option?: string; qty: number; lineCents: number }[] = [];
  let totalCents = 0;
  if (kind === "pickup") {
    const items = Array.isArray(body.items) ? body.items.slice(0, 30) : [];
    for (const it of items as { id?: unknown; qty?: unknown; option?: unknown }[]) {
      const product = typeof it.id === "string" ? productById(it.id) : undefined;
      const qty = Number(it.qty);
      if (!product || !Number.isInteger(qty) || qty < 1 || qty > 20) continue;
      const option = typeof it.option === "string" && product.options?.values.includes(it.option) ? it.option : undefined;
      if (product.options && !option) continue;
      const lineCents = product.priceCents * qty;
      orderLines.push({ name: product.name, option, qty, lineCents });
      totalCents += lineCents;
    }
    if (orderLines.length === 0) return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO;
  if (!apiKey || !to) {
    return NextResponse.json({ ok: true, demo: true, totalCents });
  }

  const rows = Object.entries(spec.fields)
    .filter(([key]) => values[key])
    .map(([key, f]) => `<tr><td style="padding:6px 12px 6px 0;color:#5c574f;vertical-align:top">${esc(f.label)}</td><td style="padding:6px 0">${esc(values[key]).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");
  const order = orderLines.length
    ? `<h3 style="font-family:Georgia,serif;font-weight:400">Order</h3><table style="border-collapse:collapse">${orderLines
        .map((l) => `<tr><td style="padding:4px 12px 4px 0">${l.qty} x ${esc(l.name)}${l.option ? ` (${esc(l.option)})` : ""}</td><td>${formatCents(l.lineCents)}</td></tr>`)
        .join("")}<tr><td style="padding:8px 12px 4px 0"><strong>Total, paid at pickup</strong></td><td><strong>${formatCents(totalCents)}</strong></td></tr></table>`
    : "";

  const resend = new Resend(apiKey);
  const id = crypto.randomUUID();
  const { error } = await resend.emails.send(
    {
      from: process.env.INQUIRY_FROM ?? "Keowee Market website <onboarding@resend.dev>",
      to: [to],
      replyTo: values.email,
      subject: `${spec.subject}: ${values.business || values.name}`,
      html: `<div style="font-family:Arial,sans-serif;color:#151515;font-size:15px"><h2 style="font-family:Georgia,serif;font-weight:400">${esc(spec.subject)}</h2><table style="border-collapse:collapse">${rows}</table>${order}</div>`,
    },
    { idempotencyKey: `inquiry/${kind}/${id}` },
  );
  if (error) {
    console.error("resend", error.name);
    return NextResponse.json({ error: "We couldn't send that just now. Please email us directly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, totalCents });
}
