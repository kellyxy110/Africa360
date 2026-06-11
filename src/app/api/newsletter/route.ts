import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, firstName } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email required." }, { status: 400 });
    }

    // TODO: integrate with Beehiiv or Mailchimp
    // For now, log and return success
    console.log("Newsletter signup:", { email, firstName });

    return NextResponse.json({
      success: true,
      message: "You're subscribed! Check your email for a welcome message.",
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to subscribe. Please try again." },
      { status: 500 }
    );
  }
}
