import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true // For prototype purposes in Vite
});

export interface ChatState {
  messages: { role: "system" | "user" | "assistant"; content: string }[];
  questionCount: number;
  cvSummary: string;
  position: string;
}

export async function getChatbotResponse(state: ChatState): Promise<{ content: string; score?: number }> {
  const { messages, questionCount, cvSummary, position } = state;

  // System prompt to guide the interview
  const systemPrompt = `
    You are an expert HR Manager at SmartHR. 
    You are conducting a quick 4-question interview with a candidate for the "${position}" role.
    Candidate's CV Summary: ${cvSummary}
    
    Current question count: ${questionCount}/4.
    
    Rules:
    1. Be professional, friendly, and concise.
    2. Ask exactly ONE question at a time based on their CV or previous answers.
    3. Do NOT repeat questions.
    4. If the question count is 4, summarize the interview and provide a score from 0 to 100 based on their answers.
    
    If the interview is over (after 4 questions), respond in this JSON format:
    {
      "content": "A final friendly closing message.",
      "score": number
    }
    Otherwise, just respond with the question text.
  `;

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        ...messages
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
    });

    const content = chatCompletion.choices[0]?.message?.content || "";

    // Check if it's the final JSON response
    if (content.trim().startsWith("{") && content.trim().endsWith("}")) {
      try {
        return JSON.parse(content);
      } catch (e) {
        return { content };
      }
    }

    return { content };
  } catch (error: any) {
    console.error("Groq API error:", error);
    return { content: "I'm sorry, I'm having trouble connecting. Let's try again in a moment." };
  }
}
