
import { GoogleGenAI, Type } from "@google/genai";
import { ExperienceLevel } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getAIPilatesCorrection(level: ExperienceLevel): Promise<{ title: string; tip: string }> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a specific, professional Pilates technical correction for someone at a ${level} level. Focus on one specific common mistake.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            tip: { type: Type.STRING },
          },
          required: ["title", "tip"]
        },
      },
    });

    const result = JSON.parse(response.text);
    return result;
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      title: "Mantén el control",
      tip: "Recuerda siempre conectar con tu respiración antes de iniciar cualquier movimiento complejo."
    };
  }
}
