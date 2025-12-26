import { GoogleGenAI } from "@google/genai";

export const getMaintenanceAdvice = async (query: string) => {
  // Initializing with the environment variable directly as required
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        systemInstruction: "You are the MEPDream Technical Assistant. You provide helpful, safety-first advice on electrical, plumbing, and mechanical maintenance. If a task sounds dangerous, always advise the user to contact a professional at Mepdream Operation Solutions (mepdreamoperations.25@gmail.com). Keep responses concise and professional.",
      },
    });

    // Access the text property directly (not as a function)
    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The technical assistant is currently offline. Please contact us at mepdreamoperations.25@gmail.com for immediate support.";
  }
};