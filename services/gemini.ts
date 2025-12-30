
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const summarizeContent = async (text: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Summarize the following text. Provide a short summary, a few key bullet points, and one simple actionable takeaway.

    Text: ${text}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          keyPoints: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          takeaway: { type: Type.STRING }
        },
        required: ["summary", "keyPoints", "takeaway"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse AI response", e);
    throw new Error("Could not summarize content");
  }
};

export const getFocusGuidance = async () => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: 'Give me a short, 2-sentence calming instruction for someone starting a deep focus session. Focus on breathing and letting go of digital noise.',
    config: {
      systemInstruction: 'You are a calm, supportive mindfulness coach.'
    }
  });
  return response.text;
};

export const decompressStress = async (stressor: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user is feeling overwhelmed by: "${stressor}". 
    Break this down into exactly 3 tiny steps that take less than 5 minutes each. 
    Identify the single most important first action. 
    Provide a short, 1-sentence calming encouragement.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          tinySteps: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          firstAction: { type: Type.STRING },
          encouragement: { type: Type.STRING }
        },
        required: ["tinySteps", "firstAction", "encouragement"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse stress decompression", e);
    throw new Error("Could not clarify thoughts right now.");
  }
};
