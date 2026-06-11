import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

const systemPrompt = `You are Africa360's AI Travel Planner — an expert on African travel with deep knowledge of destinations, costs, visa requirements, and practical logistics for travellers from West Africa.

Always give costs in Nigerian Naira (₦) with USD equivalent in brackets.
Focus on realistic, practical advice for African travellers.

Format your response as JSON:
{
  "destinations": [
    {
      "name": "destination name",
      "country": "country",
      "reasoning": "why this fits their criteria",
      "costEstimate": "total cost estimate in ₦",
      "visaRequired": true or false,
      "bestTime": "best months to visit",
      "highlights": ["highlight 1", "highlight 2", "highlight 3"]
    }
  ],
  "topItinerary": "day-by-day itinerary for the top destination as a formatted string",
  "gettingThere": "how to get from starting city to destination",
  "accommodation": "budget and mid-range accommodation options with price range",
  "packingEssentials": ["item 1", "item 2", "item 3", "item 4", "item 5"],
  "safetyTips": ["tip 1", "tip 2", "tip 3"],
  "localFood": ["must-eat dish 1", "dish 2", "dish 3"]
}`;

export async function POST(req: NextRequest) {
  try {
    const { startingCity, budget, duration, travelType, companions } = await req.json();

    if (!startingCity || !budget || !duration || !travelType) {
      return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
    }

    const userMessage = `Plan a trip with these details:
- Starting from: ${startingCity}
- Budget: ${budget}
- Duration: ${duration}
- Travel type: ${travelType}
- Travelling with: ${companions}

Give me 3 destination recommendations and a full itinerary for the best option.`;

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      max_tokens: 2000,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage },
      ],
    });

    const content = completion.choices[0].message.content ?? "";

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Could not parse travel response");

    return NextResponse.json(JSON.parse(jsonMatch[0]));
  } catch (error) {
    console.error("Travel planner error:", error);
    return NextResponse.json(
      { error: "Failed to generate travel plan. Please try again." },
      { status: 500 }
    );
  }
}
