
import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateChapterNotes = async (subject: string, chapter: string): Promise<string> => {
  const ai = getAiClient();
  const prompt = `Generate comprehensive, point-wise study notes for the Class 10 NCERT textbook for:
  Subject: ${subject}
  Chapter: ${chapter}

  Rules:
  1. Use clear headings and sub-headings.
  2. Use bullet points for easy reading.
  3. Highlight key definitions, important dates (for history), and vital formulas (for math/science).
  4. Ensure the content is accurate according to the latest NCERT syllabus.
  5. Keep it concise but information-dense.
  6. Use Markdown for formatting. Use bold text for key terms.
  7. If it's Science or Math, include critical equations or formulas.
  8. Do not include introductory filler. Start directly with the core content.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      }
    });

    return response.text || "Failed to generate notes. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating content. Please check your connection or try again later.";
  }
};
