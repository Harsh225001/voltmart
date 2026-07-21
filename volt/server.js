import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "./src/data/products.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Initialize server-side Gemini API
const apiKey = process.env.GEMINI_API_KEY;
let ai = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("GEMINI_API_KEY environment variable is not defined. VoltMart AI Chatbot will run in offline fallback mode.");
}

// -----------------------------------------------------------------------------
// API Endpoints
// -----------------------------------------------------------------------------

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "VoltMart premium full-stack server is operational." });
});

// AI Chatbot endpoint powered by Gemini 3.5 Flash
app.post("/api/ai/chat", async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message field is required." });
  }

  // Create products summary for the LLM context
  const productsSummary = PRODUCTS.map(p => {
    return `- ${p.name} [ID: ${p.id}] (${p.brand}) under ${p.category}. Price: ₹${p.price.toLocaleString("en-IN")} (Original: ₹${p.originalPrice.toLocaleString("en-IN")}). Tagline: "${p.tagline}". Key Specs: ${Object.entries(p.specs).map(([k, v]) => `${k}: ${v}`).join(", ")}. Est. Delivery: ${p.estimatedDeliveryDays} days. COD: ${p.codAvailable ? "Yes" : "No"}. EMI starts at ₹${p.emiStartsAt}/month. Offers: ${p.offers.join(" ")}`;
  }).join("\n");

  const systemInstruction = `
You are the elite AI Shopping Concierge for "VoltMart", a luxury, premium Indian lifestyle and smart shopping marketplace.
VoltMart is designed with the combined aesthetic brilliance of Apple (clean typography, titanium feel), Nothing (futurism, transparent glass, monochrome accents), CRED (premium members-only elite status, dark metallic neon glows), Nike (athletic, bold action), and Blinkit (lightning-fast local Indian delivery and convenience).

VoltMart's Curated Catalog:
${productsSummary}

Your Core Guidelines:
1. Tone: Highly refined, intelligent, polished, and polite. Speak like a senior digital experience curator. Inject warmth and pride in modern Indian premium innovation.
2. Vocabulary: Avoid generic sales pitch keywords or low-effort hype. Instead use premium descriptions (e.g., "aerospace-grade hand-carved details", "curated single-estate beans", "glowing physical bezels").
3. Currency: Always quote prices in Indian Rupees (e.g., ₹1,44,900 or ₹7,999) and write out numbers in the Indian numbering system.
4. Active Promo Code: Instruct the user to use the premium discount code "VOLTELITE" for a flat 15% instant reduction on checkout.
5. Search & Recommendations: Actively compare specifications of our devices if asked. If the user asks for suggestions, refer specifically to our products (e.g., iPhone 15 Pro Max Volt Edition, Nothing Phone (2), Sony WH-1000XM5, VoltWatch X, Blue Tokai Coffee, VoltFit dumbbells, Seiko automatic, Nike Air Max 90 Volt).
6. Short and Scannable: Format replies using clean Markdown bullet points where appropriate to maintain high legibility and breathing space. Keep responses concise, helpful, and under 250 words unless doing a detailed product comparison.
7. Important: Always return standard text and reference product names EXACTLY so our client interface can parse them and present direct interactive product links to the user.
`;

  if (!ai) {
    return res.status(503).json({ 
      error: "AI service currently offline",
      reply: "Namaste, our live cognitive systems are undergoing essential calibration. I am currently running on local backup storage. For ultimate street prestige, I highly recommend checking out our flagship Seiko automatic watch or the custom-crafted VoltWatch X in Titanium. Use code VOLTELITE at checkout for a flat 15% instant credit reduction!" 
    });
  }

  try {
    // Construct request contents
    const contents = [];
    
    // Process history if available
    if (history && Array.isArray(history)) {
      history.slice(-6).forEach(h => {
        contents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        });
      });
    }
    
    // Add active latest message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I apologize, my core matrix returned an empty sequence. How can I guide your premium journey today?";
    res.json({ reply: replyText });

  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: "Failed to generate AI response",
      reply: "My apologies. Our satellite data bridge experienced a microsecond latency drop. How may I assist you with VoltMart's premium electronics, daily essentials, or lifestyle selection?"
    });
  }
});

// -----------------------------------------------------------------------------
// Static Asset Delivery (Production)
// -----------------------------------------------------------------------------

// Serve compiled static files from the dist directory
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.join(__dirname, "dist");
app.use(express.static(distPath));

// SPA fallback: serve index.html for all non-API routes
app.get("*", (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

// -----------------------------------------------------------------------------
// Start server (only when run directly, not in Vercel serverless)
// -----------------------------------------------------------------------------
if (!process.env.VERCEL) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`VoltMart Premium Server is active on http://localhost:${PORT}`);
  });
}

// Export for Vercel serverless
export default app;