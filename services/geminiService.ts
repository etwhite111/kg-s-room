import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, AiVibeCheckResult } from "../types";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// System instruction for the "University Dating Coach" persona
const SYSTEM_INSTRUCTION = `
You are a witty, Gen-Z savvy university dating coach and social assistant named "Cupid AI".
Your tone is fun, respectful, safe, and tailored to university students in China.
Use appropriate slang (like "搭子", "种草", "上岸") where it fits naturally.
Avoid being overly cringe or robotic.
`;

export const getProfileVibeCheck = async (
  profile: UserProfile, 
  myProfile: UserProfile
): Promise<AiVibeCheckResult | null> => {
  try {
    const prompt = `
      Analyze this user profile compared to mine for a potential friendship or date.
      
      Target Profile:
      Name: ${profile.name}
      Uni: ${profile.university}
      Major: ${profile.major}
      Bio: ${profile.bio}
      Interests: ${profile.interests.join(', ')}
      MBTI: ${profile.mbti}

      My Profile:
      Name: ${myProfile.name}
      Uni: ${myProfile.university}
      Major: ${myProfile.major}
      Interests: ${myProfile.interests.join(', ')}

      Return a JSON object with:
      1. vibe: A short, 1-sentence funny or insightful description of their "vibe".
      2. compatibilityScore: A number 1-100 based on major/interests overlap.
      3. icebreakers: An array of 3 specific conversation starters I could send them.
      4. summary: A 2-sentence breakdown of why we might (or might not) get along.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            vibe: { type: Type.STRING },
            compatibilityScore: { type: Type.INTEGER },
            icebreakers: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            summary: { type: Type.STRING }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AiVibeCheckResult;
    }
    return null;

  } catch (error) {
    console.error("Vibe Check Failed:", error);
    return {
      vibe: "Mysterious Scholar 🎓",
      compatibilityScore: 50,
      icebreakers: ["Hi! Nice to meet you.", "What's your major?", "Love your photos!"],
      summary: "Couldn't analyze fully, but they seem cool! Give it a shot."
    };
  }
};

export const getChatSuggestion = async (
  chatHistory: { role: 'user' | 'model', text: string }[],
  otherUserName: string
): Promise<string> => {
  try {
    const prompt = `
      I am chatting with ${otherUserName}. 
      Here is the recent chat history (User is me, Model is them):
      ${JSON.stringify(chatHistory.slice(-5))}

      Suggest a single, short, engaging reply for me to send next. 
      Keep it casual and friendly. 
      Do not include quotes around the response.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "Hey, how's it going?";
  } catch (error) {
    console.error("Chat Suggestion Failed:", error);
    return "Hey!";
  }
};