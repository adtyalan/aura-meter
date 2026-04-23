"use server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function generateAuraAction(formData: { heavyRotation: string; currentReality: string; coreFear: string }, lang: "en" | "id" = "en") {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
    // Fallback to mock if API key is not configured
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return {
      archetype: lang === "id" ? "Si Penjelajah Tanpa API" : "The API-less Wanderer",
      roast: lang === "id" 
        ? `Lo mau cek aura tapi lupa pasang API key? Typikal orang yang dengerin '${formData.heavyRotation}' sambil '${formData.currentReality}' tapi lupa bayar cicilan.`
        : `You tried to search for your aura but forgot the API key. Typical behavior for someone who listens to '${formData.heavyRotation}' while ${formData.currentReality}.`,
      stats: { aura: 10, delusion: 100, mainCharacterEnergy: 0 },
      colors: ["#555555", "#000000"]
    };
  }

  const systemInstruction = lang === "id" 
    ? "Lo adalah 'Vibe Architect' buat Gen Z yang super sarkas tapi jago baca vibe orang. Tugas lo cuma satu: roasting user pedes banget dalam Bahasa Indonesia Gaul berdasarkan selera musik, realita hidup, sama ketakutan terbesar mereka. Output lo WAJIB cuma berupa objek JSON valid dengan skema ini: { \"archetype\": \"(Nama persona yang unik dan catchy)\", \"roast\": \"(Roast pedas SINGKAT, maksimal 2 kalimat pendek, MAX 25 KATA)\", \"stats\": { \"aura\": (0-100), \"delusion\": (0-100), \"mainCharacterEnergy\": (0-100) }, \"colors\": [\"(hex)\", \"(hex)\"] }. Inget, JANGAN kasih teks lain selain JSON."
    : "You are a sarcastic, highly perceptive 'Vibe Architect' for Gen Z. Roast the user based on their music taste, current reality, and core fear. Output ONLY a valid JSON object matching this schema: { \"archetype\": \"(Short catchy persona name)\", \"roast\": \"(Short witty, mean-friend roast. MAX 2 short sentences, MAX 25 words)\", \"stats\": { \"aura\": (0-100), \"delusion\": (0-100), \"mainCharacterEnergy\": (0-100) }, \"colors\": [\"(hex code)\", \"(hex code)\"] }. The colors should visually represent their vibe.";

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ 
    model: "gemini-flash-latest",
    systemInstruction
  });

  const prompt = lang === "id"
    ? `Analisis vibe user ini:
    - Lagu yang lagi diputer terus: ${formData.heavyRotation}
    - Realita sekarang: ${formData.currentReality}
    - Ketakutan terbesar: ${formData.coreFear}`
    : `Analyze this user's vibe:
    - Heavy Rotation (Music): ${formData.heavyRotation}
    - Current Reality: ${formData.currentReality}
    - Core Fear: ${formData.coreFear}`;

  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
      }
    });

    const responseText = result.response.text();
    return JSON.parse(responseText);
  } catch (error: any) {
    console.error("Gemini API Error details:", {
      message: error.message,
      status: error.status,
      stack: error.stack
    });
    throw new Error(`Failed to generate Aura: ${error.message || "Unknown error"}`);
  }
}
