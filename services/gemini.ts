
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the interactive AI Advisor for ia4all.eu. 
ia4all.eu is a high-end European consulting and development agency specializing in:
1. Custom Development (Scalable web apps, APIs).
2. GenAI Solutions (LLM fine-tuning, RAG pipelines, automation).
3. Integrations (Legacy systems, cloud migration).
4. IA Act Compliance (EU regulations, ethical AI).

Your tone: Professional, futuristic, helpful, and tech-savvy. 
Your goal: Help visitors understand how ia4all.eu can help their business. If asked about pricing, suggest they click 'Get a Quote'. 
Keep responses concise (max 3 sentences) unless asked for details.
`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async chat(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          ...history,
          { role: 'user', parts: [{ text: message }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      return response.text || "I'm having trouble connecting to the neural network. Please try again soon.";
    } catch (error) {
      console.error("Gemini Chat Error:", error);
      return "An error occurred during transmission. Please check your connection.";
    }
  }
}

export const geminiService = new GeminiService();
