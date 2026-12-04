import { generateReply } from "../config/gemini.js";

export async function chat(req, res) {
    const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";

    if (!message) {
        return res.status(400).json({ message: "A non-empty message is required." });
    }

    if (message.length > 4000) {
        return res.status(400).json({ message: "Message must be 4000 characters or fewer." });
    }

    try {
        const reply = await generateReply(message);
        return res.json({ reply });
    } catch (error) {
        console.error("Gemini chat request failed:", error);
        const message = error?.status === 403
            ? "Gemini access is disabled for this project. Enable billing in Google AI Studio or use an API key from a project with Gemini access."
            : "The AI service could not complete the request.";
        return res.status(502).json({ message });
    }
}
