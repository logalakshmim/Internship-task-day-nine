import { GoogleGenAI } from "@google/genai";

let client;

export async function generateReply(message) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        throw new Error("GEMINI_API_KEY is missing from backend/.env");
    }

    client ??= new GoogleGenAI({ apiKey });
    const response = await client.models.generateContent({
        model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
        contents: message,
    });

    const reply = response.text?.trim();
    if (!reply) {
        throw new Error("Gemini returned an empty response");
    }

    return reply;
}
