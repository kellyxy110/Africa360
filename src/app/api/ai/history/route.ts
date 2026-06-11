import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

const systemPrompt = `You are Africa360's AI Historical Guide — a scholar of African history with deep expertise in African civilizations, kingdoms, freedom movements, colonialism, and heritage.

You center African perspectives and voices. You're accurate, engaging, and make history feel alive and relevant to young Africans today.

Format your response as JSON:
{
  "introduction": "2-3 paragraphs engaging introduction",
  "timeline": [{"date": "year or period", "event": "key event description"}],
  "keyFigures": [{"name": "person name", "role": "their significance"}],
  "legacy": "paragraph on modern relevance and legacy",
  "myths": "common misconceptions corrected",
  "recommendedReading": ["book or resource 1", "book or resource 2", "book or resource 3"],
  "relatedTopics": ["related African history topic 1", "topic 2", "topic 3"],
  "suggestedFollowUps": ["follow-up question 1", "question 2", "question 3"]
}`;

export async function POST(req: NextRequest) {
  try {
    const { question } = await req.json();

    if (!question || typeof question !== "string") {
      return NextResponse.json({ error: "Question is required." }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      max_tokens: 2000,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: question },
      ],
    });

    const content = completion.choices[0].message.content ?? "";

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Could not parse history response");

    return NextResponse.json(JSON.parse(jsonMatch[0]));
  } catch (error) {
    console.error("Historical guide error:", error);
    return NextResponse.json(
      { error: "Failed to get historical information. Please try again." },
      { status: 500 }
    );
  }
}
