import { GoogleGenerativeAI } from "@google/generative-ai";

// Use the keys provided in .env
const PRIMARY_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Updated based on AI-DIAGNOSTIC result from the browser console
const CONFIGS = [
  { model: "gemini-flash-latest", key: PRIMARY_KEY },
  { model: "gemini-pro-latest", key: PRIMARY_KEY },
  { model: "gemini-1.5-flash", key: PRIMARY_KEY },
  { model: "gemini-1.5-pro", key: PRIMARY_KEY },
  { model: "gemini-2.0-flash", key: PRIMARY_KEY },
].filter(c => c.key);

export interface CVAnalysis {
  score: number;
  summary: string;
  skills: string[];
  recommendation: string;
}

export async function analyzeCV(file: File, position: string): Promise<CVAnalysis> {
  const base64 = await fileToBase64(file);
  const errors: string[] = [];

  if (CONFIGS.length === 0) {
    throw new Error("No Gemini API keys found in environment variables (VITE_GEMINI_API_KEY).");
  }

  for (const config of CONFIGS) {
    try {
      console.log(`[AI] Attempting analysis with ${config.model}...`);
      const genAI = new GoogleGenerativeAI(config.key);
      
      const model = genAI.getGenerativeModel({ model: config.model });

      const prompt = `
        You are an expert HR recruitment AI. 
        Analyze the attached CV for the position of "${position}".
        
        Provide the analysis in the following JSON format:
        {
          "score": number (0-100),
          "summary": "Short 2-sentence summary of the candidate's experience",
          "skills": ["Skill 1", "Skill 2", ...],
          "recommendation": "One sentence hiring recommendation"
        }
        
        Ensure the response is valid JSON and nothing else.
      `;

      const result = await model.generateContent([
        prompt,
        {
          inlineData: {
            data: base64.split(",")[1],
            mimeType: "application/pdf"
          }
        }
      ]);
      
      const response = await result.response;
      const text = response.text();
      
      const jsonStr = text.replace(/```json|```/g, "").trim();
      return JSON.parse(jsonStr);
    } catch (error: any) {
      const msg = `Error with ${config.model}: ${error.message}`;
      console.warn(`[AI] ${msg}`);
      errors.push(msg);
      continue; 
    }
  }

  throw new Error(`AI Analysis failed. Your key doesn't seem to support standard 1.5 model names.\n\nErrors:\n${errors.join("\n")}`);
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
}
