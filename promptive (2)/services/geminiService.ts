import { GoogleGenAI } from "@google/genai";

// Security: Rate Limiting
let lastRequestTime = 0;
const RATE_LIMIT_DELAY_MS = 1500; // Force 1.5s delay between AI calls to prevent abuse

const enforceRateLimit = () => {
  const now = Date.now();
  if (now - lastRequestTime < RATE_LIMIT_DELAY_MS) {
    throw new Error("Rate limit exceeded. Please wait a moment.");
  }
  lastRequestTime = now;
};

// Security: Input Sanitization
// Removes potential control characters and limits payload size
const sanitizeInput = (input: string): string => {
  if (!input) return "";
  // Trim and remove non-printable characters (basic sanitization)
  // Limit to 5000 characters to prevent massive token consumption attacks
  return input.trim().replace(/[\x00-\x1F\x7F]/g, "").substring(0, 5000);
};

// Security: Client Initialization
// Ensure API key is present and handle client creation securely
const getAIClient = (): GoogleGenAI => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        // Log generic error to avoid exposing env state in production logs
        console.error("Configuration Error: Missing API Credential");
        throw new Error("Service configuration error");
    }
    return new GoogleGenAI({ apiKey });
};

export const refinePrompt = async (roughDraft: string): Promise<string> => {
  try {
    enforceRateLimit();
    
    const cleanDraft = sanitizeInput(roughDraft);
    if (!cleanDraft) throw new Error("Input is invalid or empty");

    const ai = getAIClient();
    const model = 'gemini-2.5-flash';
    
    // Construct prompt with sanitized input
    const prompt = `
      You are an expert prompt engineer. Your task is to refine the following rough idea into a high-quality, professional LLM prompt.
      
      Rough Idea: "${cleanDraft.replace(/"/g, '\\"')}"
      
      Rules:
      1. Make it clear and specific.
      2. Use specific constraints where applicable (e.g., format, tone).
      3. Return ONLY the refined prompt text. Do not add conversational filler.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text?.trim() || "Could not generate prompt.";
  } catch (error) {
    // Security: Mask internal error details from the UI
    console.error("AI Generation request failed"); 
    throw new Error("Unable to process request at this time.");
  }
};

export const suggestCategory = async (promptContent: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return 'Other';
  }
  
  try {
    enforceRateLimit();
    const cleanContent = sanitizeInput(promptContent);
    const ai = getAIClient();
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Categorize this prompt into one of these buckets: 'Coding', 'Writing', 'Image Gen', 'Data Analysis', 'Marketing', 'Other'. Return ONLY the category name. Prompt: "${cleanContent.substring(0, 100)}..."`,
    });
    return response.text?.trim() || 'Other';
  } catch (e) {
    // Fail silently to default category without exposing errors
    return 'Other';
  }
}