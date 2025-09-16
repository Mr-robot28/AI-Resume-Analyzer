
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        overallScore: { type: Type.INTEGER, description: "Overall score from 1-100." },
        strengths: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of 3-5 specific positive points about the resume."
        },
        improvements: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of 3-7 actionable improvement suggestions."
        },
        quickActions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of 3-5 immediate, implementable changes."
        },
        atsCompatibility: { type: Type.INTEGER, description: "ATS compatibility score from 1-100." },
        missingElements: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of commonly missing resume sections (e.g., 'Summary', 'Projects')."
        },
        keywordSuggestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of 5-10 relevant keywords to add, based on the resume content."
        },
    },
    required: ["overallScore", "strengths", "improvements", "quickActions", "atsCompatibility", "missingElements", "keywordSuggestions"]
};

const getPrompt = (resumeText: string) => `
System Context: You are an expert resume reviewer and career coach with 15+ years of experience in recruiting and HR. Your task is to analyze the following resume and provide structured, actionable feedback.

Task: Analyze the following resume content and return a JSON object with your feedback.

Resume Content:
---
${resumeText}
---

Guidelines:
- Be specific and constructive in all suggestions.
- Focus on quantifiable improvements (e.g., "Add metrics to your achievements" instead of "Make it better").
- Consider Applicant Tracking System (ATS) optimization in all recommendations.
- Tailor advice to the apparent career level and industry. If not clear, provide general best practices.
- Ensure all fields in the JSON schema are populated with relevant, high-quality content.
`;

export const analyzeResume = async (resumeText: string): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: getPrompt(resumeText),
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.3,
      },
    });

    const jsonText = response.text.trim();
    const parsedResult = JSON.parse(jsonText);
    
    // Basic validation to ensure the response matches the expected structure
    if (
        typeof parsedResult.overallScore !== 'number' ||
        !Array.isArray(parsedResult.strengths) ||
        !Array.isArray(parsedResult.improvements)
    ) {
        throw new Error("Received malformed data from AI. Please try again.");
    }
    
    return parsedResult as AnalysisResult;

  } catch (error) {
    console.error("Error analyzing resume with Gemini API:", error);
    throw new Error("Failed to get analysis from AI service. The service might be temporarily unavailable or the resume content could not be processed.");
  }
};
