import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getExplanation = async (question: string, answer: string, userError: string): Promise<string> => {
  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      You are a friendly English tutor for Vietnamese speakers. 
      The student was asked: "${question}".
      The correct answer is: "${answer}".
      The student answered: "${userError}".
      
      Please explain briefly in Vietnamese (Tiếng Việt) why their answer might be wrong and explain the grammar or vocabulary of the correct answer. Keep it encouraging and under 50 words.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Không thể tải giải thích lúc này.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Rất tiếc, AI đang bận. Hãy thử lại sau.";
  }
};

export const getQuickTip = async (topic: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Give a fun, 1-sentence fact or tip about learning English topic: "${topic}" for a Vietnamese learner. Reply in Vietnamese.`,
        });
        return response.text || "Học tiếng Anh mỗi ngày giúp bạn tiến bộ nhanh chóng!";
    } catch (e) {
        return "Cố gắng lên bạn nhé!";
    }
}
