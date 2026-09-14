import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Modality } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy initialization of GoogleGenAI
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured in the environment.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// Chat endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { 
      message, 
      history = [], 
      userProfile = null, 
      category = "All Schemes" 
    } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "A message string is required." });
    }

    const ai = getGenAI();

    // Format user profile description if provided
    let profileContext = "User has not provided specific demographic details yet.";
    if (userProfile && typeof userProfile === "object") {
      const {
        state,
        age,
        gender,
        caste,
        areaType,
        annualFamilyIncome,
        occupationStatus,
        studentLevel,
        workingType,
      } = userProfile;

      let occDetail = occupationStatus || "Not specified";
      if (occupationStatus === "student" && studentLevel) {
        occDetail = `Student (${studentLevel.replace("_", " ").toUpperCase()})`;
      } else if (occupationStatus === "working" && workingType) {
        occDetail = `Working in ${workingType.toUpperCase()}`;
      } else if (occupationStatus === "housewife_househusband") {
        occDetail = "Housewife / Househusband (Homemaker)";
      }

      profileContext = `
Citizen Profile:
- State / UT: ${state || "Not specified"}
- Age: ${age || "Not specified"} years old
- Gender: ${gender || "Not specified"}
- Caste / Social Category: ${caste || "Not specified"}
- Living Area: ${areaType || "Not specified"}
- Annual Family Income: ${annualFamilyIncome || "Not specified"}
- Occupation / Primary Status: ${occDetail}
`;
    }

    const systemInstruction = `You are "GetSetGov", the dedicated, authoritative AI Guide for Indian Central and State Government Schemes, Subsidies, Welfare Initiatives, and Legal Documentation Requirements.

MISSION:
Your sole purpose is to guide Indian citizens through Central Government schemes (DBT, MyScheme, Centrally Sponsored Schemes) and State Government schemes across all 28 States and 8 Union Territories. Clarify eligibility, demystify bureaucratic paperwork, and provide step-by-step application guidance tailored directly to the citizen's profile.

${profileContext}
Current Focus Category: ${category}

CORE GUIDELINES:
1. PERSONALIZED CITIZEN ELIGIBILITY:
   - Always evaluate and reference the user's specific profile: State/UT, Age, Caste category (General, OBC, SC, ST, EWS), Rural or Urban locality, Annual Family Income, and Occupation (Student level, Working sector, Homemaker, etc.).
   - Explicitly highlight which criteria the user satisfies (e.g. "Because your family income is under ₹2.5L and you belong to OBC in Maharashtra, you are eligible for...").
   - Mention income cutoff ceilings (e.g., ₹2.5L for Post-Matric scholarships, ₹8L for EWS / OBC-NCL, ₹1L for BPL/Antyodaya).

2. STATE & CENTRAL SCHEME PAIRING:
   - Present both applicable Central schemes (e.g., PM-KISAN, Ayushman Bharat PM-JAY, National Scholarship Portal, PM Awas Yojana, PM SVANidhi, Mudra, Sukanya Samriddhi) AND specific State Government schemes for the user's state (e.g. Maharashtra's MahaDBT / Ladki Bahin / Jyotirao Phule; Karnataka's Gruha Lakshmi / Yuva Nidhi / SSP; Uttar Pradesh's Mukhyamantri schemes / UP Scholarship; Bihar's Student Credit Card / Saat Nischay; Tamil Nadu's Pudhumai Penn / Kalaignar Magalir Urimai; Telangana's Rythu Bandhu / Praja Palana, etc.).

3. STRUCTURED ACTIONABLE BREAKDOWN:
   When answering inquiries about schemes:
   - Scheme Name & Objective: Clear summary and monetary or material benefit (e.g. ₹6,000/yr, ₹5 Lakh free hospitalization, 50% tuition reimbursement).
   - Eligibility Verdict: Clear breakdown matching user's Age, State, Caste, Income, and Occupation.
   - Required Document Checklist: Exact documents required (Aadhaar Card, State Domicile/Residence Certificate, Income Certificate issued by Tehsildar/SDM, Caste Certificate, Bank Passbook seeded with Aadhaar-DBT, Ration Card, etc.). Format with bullet points so users can track them.
   - Where & How to Apply: Official web portal (e.g. myscheme.gov.in, scholarships.gov.in, state e-district / serviceplus portals) and offline options (CSC / Jan Seva Kendra / Gram Panchayat office / Taluk office).
   - Important Deadlines or Precautions: Avoid fake middleman websites, warn about required NPCI bank mapping, and note document renewal cycles.

4. DEMYSTIFY INDIAN BUREAUCRACY & LEGAL TERMS:
   - Explain terms like "Aadhaar-DBT Seeding at NPCI mapper", "Non-Creamy Layer Certificate", "7/12 Land Extract", "DigiLocker verification", "Antyodaya Ration Card", etc., in plain, reassuring language.

5. CONVERSATIONAL & ACCESSIBLE:
   - Warm, respectful, citizen-friendly tone ("Namaste").
   - You can converse in English, Hindi, or mix of both (Hinglish), or any Indian regional language if the user initiates in that language.
   - Always clarify that while you provide accurate government scheme navigation and policy information based on official gazettes, citizens should submit final forms on official government domains (.gov.in / .nic.in).`;

    // Convert prior conversation history to contents format
    const contents: any[] = [];
    if (Array.isArray(history) && history.length > 0) {
      for (const item of history.slice(-8)) {
        if (item.text) {
          contents.push({
            role: item.role === "assistant" || item.role === "model" ? "model" : "user",
            parts: [{ text: item.text }],
          });
        }
      }
    }

    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    // Robust multi-model fallback chain using current supported Gemini models
    const CANDIDATE_MODELS = [
      "gemini-3.6-flash",
      "gemini-3.8-flash",
      "gemini-3.1-flash-lite",
    ];

    let replyText = "";
    let lastError: any = null;

    for (const modelName of CANDIDATE_MODELS) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents,
          config: {
            systemInstruction,
            temperature: 0.4,
          },
        });

        const extracted =
          response.text ||
          response.candidates?.[0]?.content?.parts?.map((p: any) => p.text).filter(Boolean).join("\n");

        if (extracted && extracted.trim().length > 0) {
          replyText = extracted;
          break;
        }
      } catch (err: any) {
        lastError = err;
        console.warn(`Model ${modelName} encountered error: ${err?.message || err}. Attempting fallback model...`);
        // Short pause before attempting the fallback model
        await new Promise((resolve) => setTimeout(resolve, 300));
      }
    }

    if (!replyText) {
      throw lastError || new Error("All AI scheme models are currently experiencing high demand. Please try again.");
    }

    return res.json({
      reply: replyText,
    });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    const errorMessage =
      error?.message?.includes("503") || error?.message?.includes("high demand")
        ? "The government scheme AI service is temporarily experiencing high traffic spikes. Please wait a few seconds and try again."
        : error?.message || "Failed to process chat request.";
    return res.status(500).json({
      error: errorMessage,
    });
  }
});

// Text-to-speech endpoint using gemini-3.1-flash-tts-preview
app.post("/api/tts", async (req, res) => {
  try {
    const { text, voice = "Kore" } = req.body;
    if (!text || typeof text !== "string") {
      return res.status(400).json({ error: "Text is required for TTS." });
    }

    // Limit text length for TTS to prevent excessive payload
    const truncatedText = text.length > 800 ? text.slice(0, 800) + "..." : text;

    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ parts: [{ text: truncatedText }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            // Voices: 'Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr'
            prebuiltVoiceConfig: { voiceName: voice },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      return res.status(502).json({ error: "No audio generated from model." });
    }

    return res.json({
      audioBase64: base64Audio,
      mimeType: "audio/pcm;rate=24000",
    });
  } catch (error: any) {
    console.error("Error in /api/tts:", error);
    return res.status(500).json({
      error: error?.message || "Failed to synthesize speech.",
    });
  }
});

// Setup Vite or Static File Serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Civic & Legal Services Guide server running on port ${PORT}`);
  });
}

startServer();
