import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let payload: any = {};

    if (contentType.includes("application/json")) {
      payload = await request.json();
    } else if (contentType.includes("application/x-www-form-urlencoded")) {
      const form = await request.formData();
      form.forEach((value, key) => {
        payload[key] = value;
      });
    } else {
      // Try formData as a fallback
      try {
        const form = await request.formData();
        form.forEach((value, key) => {
          payload[key] = value;
        });
      } catch (e) {}
    }

    const {
      name = "",
      email = "",
      subject = "New Contact Message",
      message = "",
      type = "general",
    } = payload || {};

    if (!message || !email) {
      return NextResponse.json(
        { error: "Email and message are required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Email service not configured" },
        { status: 500 }
      );
    }

    const toAddress = "rehmanwaraich107@gmail.com";

    const text = [
      `Type: ${type}`,
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n");

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "DevLogix <onboarding@resend.dev>",
        to: [toAddress],
        reply_to: email,
        subject,
        text,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      return NextResponse.json(
        { error: "Failed to send email", details: err },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
