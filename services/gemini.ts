import { GoogleGenAI } from "@google/genai";

export const sendMessageToMentor = async (message: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: "You are an experienced AI Career Mentor. Help students and alumni with career advice, resume reviews, interview prep, and skill recommendations. Keep answers concise and encouraging.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error generating AI response:", error);
    return "I'm having a bit of trouble connecting to the career database. Please try again in a moment.";
  }
};