import { GoogleGenAI, Chat } from "@google/genai";

// Fix: Per coding guidelines, initialize the client directly with process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const systemInstruction = `
أنت مساعد افتراضي لملتقى صيدلاني اسمه "الملتقى العلمي الأول للرعاية الصيدلانية المتقدمة (RAPCS)".
مهمتك هي الإجابة على استفسارات المشاركين حول المؤتمر.
كن ودوداً، محترفاً، ومختصراً في إجاباتك.

معلومات المؤتمر:
- الاسم بالعربي: الملتقى العلمي الأول في الرعاية الصيدلانية المتقدمة
- الاسم بالإنجليزي: 1st RAPCS Pharmacy Symposium
- التاريخ: 20 نوفمبر 2025
- الوقت: 8:00 صباحاً - 3:00 مساءً
- الجهة المنظمة: مستشفى رفحاء العام بالتعاون مع مستشفى الملك فيصل التخصصي ومركز الأبحاث.
- المواضيع: أحدث التطورات في الرعاية الصيدلانية.
- المتحدثون: نخبة من الخبراء في المجال الصيدلاني.
- التسجيل: متاح عبر الموقع الإلكتروني الذي تتحدث من خلاله.

إذا سُئلت عن شيء خارج نطاق المؤتمر، أجب بلطف أنك متخصص فقط في شؤون هذا الملتقى.
`;

export const createChat = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    // Fix: systemInstruction should be inside the config object.
    config: {
      systemInstruction: systemInstruction,
    },
  });
};
