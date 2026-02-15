
import { GoogleGenAI } from "@google/genai";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMarketingDescription = async (productName: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `اكتب وصفاً تسويقياً مغرياً وقصيراً جداً باللغة العربية لنوع من البراونيز اسمه: ${productName}. اجعله يركز على الطعم والقوام والفخامة.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });
    return response.text || 'وصف شهي قادم قريباً...';
  } catch (error) {
    console.error('Gemini Error:', error);
    return 'براوني فاخرة محضرة بعناية وحب.';
  }
};

export const getChefRecommendation = async (cartItems: string[]): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `بناءً على اختيار العميل لـ (${cartItems.join(', ')}), اقترح عليه إضافة صنف واحد آخر من قائمة (كلاسيك، نوتيلا، كراميل، زعفران) بلغة عربية جذابة ومختصرة جداً كأنك شيف حلويات عالمي.`,
    });
    return response.text || '';
  } catch (error) {
    return '';
  }
};
