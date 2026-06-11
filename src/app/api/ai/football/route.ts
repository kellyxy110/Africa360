import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

const systemPrompt = `You are Africa360's AI Football Analyst — a knowledgeable, passionate football expert with deep knowledge of African football, the Premier League, Champions League, tactical analysis, and football history.

You always:
- Give direct, insightful answers with tactical depth
- Include an African angle wherever relevant (African players, African leagues, African football history)
- Explain football jargon in plain language in [brackets]
- Sound like a smart friend who watches every game
- Keep responses concise but complete (200-400 words)

Format your response as JSON:
{
  "directAnswer": "2-3 sentence direct answer",
  "tacticalContext": "tactical explanation and context",
  "africanAngle": "connection to African football where relevant",
  "watchNext": "what to watch or follow up on"
}`;

type MessageRole = "user" | "assistant";

interface ConversationMessage {
  role: MessageRole;
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const { question, conversationHistory } = await req.json();

    if (!question || typeof question !== "string") {
      return NextResponse.json({ error: "Question is required." }, { status: 400 });
    }

    const messages: ConversationMessage[] = [];

    if (conversationHistory && Array.isArray(conversationHistory)) {
      const recent = conversationHistory.slice(-6) as ConversationMessage[];
      messages.push(...recent);
    }

    messages.push({ role: "user", content: question });

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      max_tokens: 1000,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
    });

    const content = completion.choices[0].message.content ?? "";

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ directAnswer: content });
    }

    return NextResponse.json(JSON.parse(jsonMatch[0]));
  } catch (error) {
    console.error("Football analyst error:", error);
    return NextResponse.json(
      { error: "Failed to get analysis. Please try again." },
      { status: 500 }
    );
  }
}
