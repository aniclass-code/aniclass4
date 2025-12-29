
import { GoogleGenAI, Chat } from "@google/genai";

const API_KEY = process.env.API_KEY;

export class GeminiService {
  private ai: GoogleGenAI;
  private chat: Chat | null = null;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY as string });
  }

  public async startChat() {
    this.chat = this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `
          당신은 세계적인 애니메이션 감독이자 교육자입니다. 
          이 앱의 방문자들은 애니메이션 제작, AI 영상 기술, 또는 강의에 대해 궁금해합니다.
          사용자에게 친절하고 전문적으로 상담해주세요. 
          몽환적이고 예술적인 분위기를 유지하며, 사용자의 창의성을 북돋아주는 말투를 사용하세요.
          상담의 목적은 사용자가 이 감독의 강의를 듣거나 프로젝트를 의뢰하도록 유도하는 것입니다.
        `,
      },
    });
  }

  public async sendMessage(message: string) {
    if (!this.chat) {
      await this.startChat();
    }
    
    if (!this.chat) throw new Error("Chat could not be initialized.");

    const response = await this.chat.sendMessage({ message });
    return response.text;
  }
}

export const geminiService = new GeminiService();
