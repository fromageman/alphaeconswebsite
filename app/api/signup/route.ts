import { createHash } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { after, type NextRequest, NextResponse } from "next/server";
import { signupSchema, type SignupPayload } from "@/lib/signup-schema";

export const runtime = "nodejs";

const RATE_LIMIT_PER_HOUR = 3;

function getEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}

function getSupabaseAdmin() {
  return createClient(getEnv("NEXT_PUBLIC_SUPABASE_URL"), getEnv("SUPABASE_SERVICE_ROLE_KEY"), {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

function getClientIp(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

function hashIp(ip: string) {
  return createHash("sha256").update(`${ip}:${getEnv("IP_HASH_SALT")}`).digest("hex");
}

function rowFromSignup(data: SignupPayload, request: NextRequest, ipHash: string) {
  return {
    role: data.role,
    full_name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    phone: data.phone.trim(),
    channel: data.channel,
    year: data.year,
    school: data.school.trim(),
    subject: data.subject,
    source: data.source,
    user_agent: request.headers.get("user-agent"),
    ip_hash: ipHash,
  };
}

async function sendTelegramNotification(data: SignupPayload) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn("Telegram env vars are missing; signup notification skipped.");
    return;
  }

  const text = [
    "New AlphaEcons signup",
    "",
    `${data.role} · ${data.name}`,
    `${data.channel} · ${data.phone}`,
    `${data.email}`,
    `${data.year} · ${data.school}`,
    `${data.subject}`,
    `Source: ${data.source}`,
  ].join("\n");

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      disable_web_page_preview: true,
    }),
  });

  if (!response.ok) {
    console.error("Telegram notification failed", await response.text());
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Please check your details and try again." },
      { status: 400 },
    );
  }

  if (
    body &&
    typeof body === "object" &&
    "website" in body &&
    typeof body.website === "string" &&
    body.website.trim().length > 0
  ) {
    return NextResponse.json({ ok: true });
  }

  const parsed = signupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check your details and try again." },
      { status: 400 },
    );
  }

  try {
    const supabase = getSupabaseAdmin();
    const ipHash = hashIp(getClientIp(request));
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();

    const { count, error: countError } = await supabase
      .from("signups")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", oneHourAgo);

    if (countError) {
      console.error("Supabase rate-limit query failed", countError);
      return NextResponse.json(
        { ok: false, error: "Something went wrong. Please try again." },
        { status: 500 },
      );
    }

    if ((count ?? 0) >= RATE_LIMIT_PER_HOUR) {
      return NextResponse.json(
        { ok: false, error: "You've submitted a few times already. Please try again later." },
        { status: 429 },
      );
    }

    const { error: insertError } = await supabase
      .from("signups")
      .insert(rowFromSignup(parsed.data, request, ipHash));

    if (insertError) {
      console.error("Supabase signup insert failed", insertError);
      return NextResponse.json(
        { ok: false, error: "Something went wrong. Please try again." },
        { status: 500 },
      );
    }

    after(() => sendTelegramNotification(parsed.data).catch((error) => {
      console.error("Telegram notification failed", error);
    }));

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Signup route failed", error);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
