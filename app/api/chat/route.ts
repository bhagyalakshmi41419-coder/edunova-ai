import { NextResponse } from "next/server";
import { GoogleGenerativeAI, Content } from "@google/generative-ai";

type IncomingMessage = { role: "user" | "assistant"; content: string };

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = body?.message;
    const rawHistory = body?.history;

    if (typeof message !== "string" || !message.trim() || message.length > 6000) {
      return NextResponse.json(
        { error: "Please enter a message under 6,000 characters." },
        { status: 400 }
      );
    }

    const history: Content[] = Array.isArray(rawHistory)
      ? rawHistory
          .filter(
            (item: IncomingMessage) =>
              item &&
              (item.role === "user" || item.role === "assistant") &&
              typeof item.content === "string" &&
              item.content.trim().length > 0
          )
          .slice(-12)
          .map((item: IncomingMessage) => ({
            role: item.role === "assistant" ? "model" : "user",
            parts: [{ text: item.content.slice(0, 6000) }],
          }))
      : [];

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "AI is not configured yet." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenerativeAI(apiKey);
    const model = ai.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction:
        "You are EduNova AI, a helpful education assistant. Explain concepts clearly, adapt to the student's level, remember the context of this conversation, and encourage independent learning. If a student asks a follow-up, use the earlier conversation when relevant.",
    });

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(message.trim());

    return NextResponse.json({
      reply: result.response.text(),
    });
  } catch (error) {
    console.error("EduNova AI error:", error);

    return NextResponse.json(
      { error: "Unable to generate a response. Please try again." },
      { status: 500 }
    );
  }
}
