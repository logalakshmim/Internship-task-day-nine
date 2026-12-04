import "dotenv/config";
import cors from "cors";
import express from "express";
import rateLimiter from "./middleware/rateLimiter.js";
import aiRoutes from "./routes/aiRoutes.js";

const app = express();
app.disable("x-powered-by");
const port = Number(process.env.PORT) || 5001;
const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

app.use(cors({ origin: clientUrl }));
app.use(express.json({ limit: "10kb" }));
app.use("/api/ai", rateLimiter, aiRoutes);

app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});

app.listen(port, () => {
    console.log(`AI chatbot backend listening on port ${port}`);
});
