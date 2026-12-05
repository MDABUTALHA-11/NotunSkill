import { NextResponse } from "next/server";

interface SubmitPayload {
  type: "enrollment" | "contact";
  name: string;
  contact?: string;
  phone?: string;
  email?: string;
  packageName?: string;
  packagePrice?: string;
  message?: string;
  language?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SubmitPayload;

    if (!body.name?.trim()) {
      return NextResponse.json(
        { ok: false, error: "Name is required." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    const record = {
      timestamp: new Date().toISOString(),
      type: body.type || "contact",
      name: body.name.trim(),
      phone: body.phone?.trim() || "",
      email: body.email?.trim() || "",
      contact: body.contact?.trim() || "",
      packageName: body.packageName || "",
      packagePrice: body.packagePrice || "",
      message: body.message?.trim() || "",
      language: body.language || "en",
    };

    if (!webhookUrl) {
      console.warn(
        "[NotunSkill] GOOGLE_SHEETS_WEBHOOK_URL is not set. Submission logged locally:",
        record
      );
      return NextResponse.json({
        ok: true,
        savedToSheet: false,
        message: "Received (Google Sheets webhook not configured yet).",
      });
    }

    const sheetResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
    });

    if (!sheetResponse.ok) {
      throw new Error(`Google Sheets webhook returned ${sheetResponse.status}`);
    }

    return NextResponse.json({ ok: true, savedToSheet: true });
  } catch (error) {
    console.error("[NotunSkill] /api/submit error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save submission. Please try again." },
      { status: 500 }
    );
  }
}
