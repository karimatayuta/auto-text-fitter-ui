
import { GoogleGenAI, Type } from "@google/genai";
import { OptimizationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizeTextForLayout = async (
  text: string,
  targetColumns: number,
  targetFontSize: number
): Promise<OptimizationResult> => {
  const prompt = `
    以下の文章を指定されたレイアウト（${targetColumns}段組み、フォントサイズ${targetFontSize}px相当）に収まるように最適化してください。
    
    要件：
    1. 意味を変えずに、より簡潔な表現にする。
    2. 必要に応じて箇条書き（Bullet Points）を活用する。
    3. 段組みに適した区切りを意識する。
    
    文章：
    ${text}
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          optimizedText: {
            type: Type.STRING,
            description: '最適化された後の文章',
          },
          suggestion: {
            type: Type.STRING,
            description: 'レイアウトに関するアドバイス',
          },
          reason: {
            type: Type.STRING,
            description: 'なぜこのように最適化したかの理由',
          },
        },
        required: ["optimizedText", "suggestion", "reason"]
      },
    },
  });

  try {
    return JSON.parse(response.text) as OptimizationResult;
  } catch (e) {
    return {
      optimizedText: text,
      suggestion: "解析に失敗しました。元の文章を表示します。",
      reason: "Error in JSON parsing"
    };
  }
};
