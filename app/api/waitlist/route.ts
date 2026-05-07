import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { sendNotification } from "@/lib/notify";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const VALID_INTENTS = ["waitlist", "access", "demo", "sales"];

/** Minimum time (in ms) a human would take to fill the form */
const MIN_SUBMIT_TIME_MS = 3_000;

/** Field length limits */
const LIMITS = {
  name: 100,
  email: 160,
  company: 120,
  role: 120,
  useCase: 120,
  message: 2000,
} as const;

export async function POST(request: Request) {
  try {
    // --- Rate limiting ---
    const clientIp = getClientIp(request);
    const rateLimitResult = checkRateLimit(`contact:${clientIp}`);
    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many requests. Please try again later.",
        },
        { status: 429 },
      );
    }

    // --- Parse body ---
    const body = await request.json();
    const { name, email, company, role, useCase, message, intent, website, startedAt } = body;

    // --- Honeypot check: if the hidden "website" field has a value, it's a bot ---
    if (website && website.trim().length > 0) {
      // Silently accept but don't process
      console.log("[honeypot] Bot detected via website field. Silently accepted.");
      return NextResponse.json({ success: true });
    }

    // --- Submission time check: reject if submitted too fast ---
    if (startedAt) {
      const elapsed = Date.now() - new Date(startedAt).getTime();
      if (elapsed < MIN_SUBMIT_TIME_MS) {
        console.log(`[timing] Suspiciously fast submission (${elapsed}ms). Silently accepted.`);
        return NextResponse.json({ success: true });
      }
    }

    // --- Server-side validation ---
    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, error: "Please enter your name." },
        { status: 400 },
      );
    }

    if (!email || !email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid work email." },
        { status: 400 },
      );
    }

    if (!useCase || !useCase.trim()) {
      return NextResponse.json(
        { success: false, error: "Please select a use case." },
        { status: 400 },
      );
    }

    // --- Validate intent ---
    const validatedIntent = intent && VALID_INTENTS.includes(intent) ? intent : "waitlist";

    // --- Validate field lengths ---
    if (name.trim().length > LIMITS.name) {
      return NextResponse.json(
        { success: false, error: "Name is too long." },
        { status: 400 },
      );
    }

    if (email.trim().length > LIMITS.email) {
      return NextResponse.json(
        { success: false, error: "Email is too long." },
        { status: 400 },
      );
    }

    if (company && company.trim().length > LIMITS.company) {
      return NextResponse.json(
        { success: false, error: "Company name is too long." },
        { status: 400 },
      );
    }

    if (role && role.trim().length > LIMITS.role) {
      return NextResponse.json(
        { success: false, error: "Role is too long." },
        { status: 400 },
      );
    }

    if (useCase.trim().length > LIMITS.useCase) {
      return NextResponse.json(
        { success: false, error: "Use case is too long." },
        { status: 400 },
      );
    }

    if (message && message.trim().length > LIMITS.message) {
      return NextResponse.json(
        { success: false, error: "Message is too long." },
        { status: 400 },
      );
    }

    // --- Check Supabase configuration ---
    if (!supabaseUrl || !supabaseServiceRoleKey) {
      console.error("Missing Supabase environment variables");
      return NextResponse.json(
        { success: false, error: "Something went wrong. Please try again later." },
        { status: 500 },
      );
    }

    // --- Initialize Supabase admin client ---
    const supabase = createClient(supabaseUrl, supabaseServiceRoleKey);

    // --- Collect metadata ---
    const userAgent = request.headers.get("user-agent") || undefined;

    // --- Insert into waitlist_submissions table ---
    const { error: insertError } = await supabase.from("waitlist_submissions").insert({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: company?.trim() || null,
      role: role?.trim() || null,
      use_case: useCase.trim(),
      message: message?.trim() || null,
      intent: validatedIntent,
      source: "contact_page",
      ip: clientIp === "unknown" ? null : clientIp,
      user_agent: userAgent || null,
    });

    if (insertError) {
      console.error("Supabase insert error:", insertError);
      return NextResponse.json(
        { success: false, error: "Something went wrong. Please try again later." },
        { status: 500 },
      );
    }

    // --- Send notification (fire-and-forget, never blocks the response) ---
    sendNotification({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: company?.trim(),
      role: role?.trim(),
      useCase: useCase.trim(),
      message: message?.trim(),
      intent: validatedIntent,
      ip: clientIp,
      userAgent: userAgent,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Unexpected error:", err);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again later." },
      { status: 500 },
    );
  }
}
