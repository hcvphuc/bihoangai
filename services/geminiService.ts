import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API
// Note: In a real production app, ensure your API key is secure.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateChatResponse = async (message: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash'; 
    const response = await ai.models.generateContent({
      model: model,
      contents: message,
      config: {
        systemInstruction: "You are Genyu, a helpful AI teaching assistant for an online course platform called Genyu.IO. You specialize in explaining Google Gemini Nano and Kling AI technologies. Keep answers concise, encouraging, and helpful for students.",
      }
    });

    return response.text || "Xin lỗi, tôi đang gặp sự cố kết nối. Vui lòng thử lại sau.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Hệ thống đang bảo trì. Vui lòng thử lại sau.";
  }
};