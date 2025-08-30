
import { GoogleGenAI, Modality } from "@google/genai";
import { fileToBase64 } from '../utils/fileUtils';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface SynthesizeResult {
  imageUrl: string | null;
  text: string | null;
}

export const synthesizeClothing = async (
  characterFile: File,
  clothingFile: File,
  prompt: string
): Promise<SynthesizeResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API 키가 설정되지 않았습니다. 앱 관리자에게 문의하여 설정을 완료해주세요.");
  }

  try {
    const base64CharData = await fileToBase64(characterFile);
    const charMimeType = characterFile.type;
    const base64ClothData = await fileToBase64(clothingFile);
    const clothMimeType = clothingFile.type;


    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64CharData,
              mimeType: charMimeType,
            },
          },
          {
            inlineData: {
              data: base64ClothData,
              mimeType: clothMimeType,
            },
          },
          {
            text: `Take the clothing item from the second image and realistically synthesize it onto the character in the first image. Keep the character's pose, body shape, and the background the same. Additional instructions: ${prompt}`,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    let resultImageUrl: string | null = null;
    let resultText: string | null = null;
    
    if (response.candidates && response.candidates.length > 0) {
        const candidate = response.candidates[0];
        for (const part of candidate.content.parts) {
            if (part.inlineData) {
                const base64ImageBytes = part.inlineData.data;
                const imageMimeType = part.inlineData.mimeType;
                resultImageUrl = `data:${imageMimeType};base64,${base64ImageBytes}`;
            } else if (part.text) {
                resultText = part.text;
            }
        }
    }
    
    return { imageUrl: resultImageUrl, text: resultText };

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`의상 합성에 실패했습니다: ${error.message}`);
    }
    throw new Error("이미지 합성 중 알 수 없는 오류가 발생했습니다.");
  }
};