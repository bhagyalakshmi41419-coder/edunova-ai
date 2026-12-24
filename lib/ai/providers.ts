import { GoogleGenerativeAI } from "@google/generative-ai";

export function getGeminiModel() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const ai = new GoogleGenerativeAI(apiKey);

  return ai.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction:
      "You are EduNova AI, a friendly and knowledgeable education assistant. Help students understand concepts clearly.",
  });
}
