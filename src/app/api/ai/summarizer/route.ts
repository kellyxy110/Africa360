import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text || typeof text !== "string" || text.trim().length < 50) {
      return NextResponse.json(
        { error: "Please provide article text (at least 50 characters)." },
        { status: 400 }
      );
    }

    const prompt = `You are Africa360 Magazine's AI News Summarizer. Summarize the following article for African readers.

ARTICLE:
${text.slice(0, 8000)}

Generate THREE summaries:

VERSION 1 — 1-Minute Read (exactly 150 words):
The core story in plain language. What happened? Who? Where? When? Why it matters for Africa.

VERSION 2 — 3-Minute Read (exactly 450 words):
Full context, background, key details, and the impact on Africa.

VERSION 3 — Full Analysis (exactly 800 words):
Complete breakdown: historical context, multiple perspectives, implications for Africa, what happens next.

Return valid JSON in this exact format:
{
  "oneMinute": "...",
  "threeMinute": "...",
  "fullAnalysis": "..."
}

Tone: Journalistic, accurate, accessible to educated African readers aged 18-40.`;

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      max_tokens: 2500,
      messages: [{ role: "user", content: prompt }],
    });

    const content = completion.choices[0].message.content ?? "";

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Could not parse summary response");

    const summaries = JSON.parse(jsonMatch[0]);
    return NextResponse.json(summaries);
  } catch (error) {
    console.error("Summarizer error:", error);
    return NextResponse.json(
      { error: "Failed to generate summary. Please try again." },
      { status: 500 }
    );
  }
}
