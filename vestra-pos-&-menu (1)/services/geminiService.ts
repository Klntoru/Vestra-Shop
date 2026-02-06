
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBusinessInsights = async (salesData: any[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analisis data penjualan restoran berikut dan berikan 3 poin ringkasan strategis dalam Bahasa Indonesia: ${JSON.stringify(salesData)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            insights: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Strategic business insights in Indonesian"
            }
          },
          required: ["insights"]
        }
      }
    });
    
    return JSON.parse(response.text).insights;
  } catch (error) {
    console.error("Error fetching insights:", error);
    return ["Gagal memuat insights.", "Periksa koneksi internet Anda.", "Pastikan API Key valid."];
  }
};
