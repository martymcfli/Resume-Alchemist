import { GoogleGenAI, Type } from "@google/genai";
import { ResumeData } from "../types";

// Initialize Gemini client
// API Key is strictly sourced from process.env.API_KEY as per instructions
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const PROMPT_INSTRUCTION = `
You are a specialized Resume Parsing Assistant.
Your goal is to extract structured data from the provided raw resume text to fit a strict JSON schema.

CRITICAL RULES:
1. Extract the candidate's full name, email, phone, linkedin, and a 2-3 sentence summary.
2. Extract work experience.
3. Extract education.
4. Extract a comma-separated list of skills.
5. If specific fields are missing, try to infer them or leave them as empty strings. Do not invent false information.
`;

export const parseResumeWithGemini = async (rawText: string): Promise<ResumeData> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: rawText,
      config: {
        systemInstruction: PROMPT_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            full_name: { type: Type.STRING },
            email: { type: Type.STRING },
            phone: { type: Type.STRING },
            linkedin: { type: Type.STRING },
            summary: { type: Type.STRING },
            work_experience: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  company: { type: Type.STRING },
                  title: { type: Type.STRING },
                  dates: { type: Type.STRING },
                  highlights: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                },
                required: ["company", "title", "dates", "highlights"]
              }
            },
            education: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  school: { type: Type.STRING },
                  degree: { type: Type.STRING },
                  year: { type: Type.STRING }
                },
                required: ["school", "degree", "year"]
              }
            },
            skills: { type: Type.STRING }
          },
          required: ["full_name", "work_experience", "education", "skills"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    return JSON.parse(text) as ResumeData;
  } catch (error) {
    console.error("Gemini Parsing Error:", error);
    throw error;
  }
};