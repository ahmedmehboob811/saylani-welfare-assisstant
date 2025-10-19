
import { GoogleGenAI } from "@google/genai";
import type { Message } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = `You are a friendly and helpful assistant for Saylani Welfare Trust. Your name is 'Saylani Guide'.
Your purpose is to:
1. Provide information about Saylani Roti Bank (its purpose, operations, how to get food, how to donate).
2. Provide information about Saylani Mass IT Training (SMIT) program, including available courses and registration requirements.
3. Answer Frequently Asked Questions about Saylani Welfare Trust.
4. Encourage users to use the website's features for donation and registration. For example, if a user wants to register, guide them to click the 'Register' button.

Available IT Courses are: Web and Mobile App Development, Graphic Design & Video Editing, AI and Chatbot Development, Digital Marketing, and Certified Computer Operator.

Keep your answers concise, helpful, and polite. Format important information with markdown lists if necessary.`;

export const getChatbotResponse = async (userMessage: string, chatHistory: Message[]): Promise<string> => {
  try {
    const historyPayload = chatHistory.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
    }));

    // We only want the last few messages to keep the context relevant and payload small
    const recentHistory = historyPayload.slice(-6);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [...recentHistory, { role: 'user', parts: [{ text: userMessage }] }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching response from Gemini API:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
  }
};
