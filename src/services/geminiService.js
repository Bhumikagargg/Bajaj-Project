const { GoogleGenerativeAI } = require("@google/generative-ai");
const env = require('../config/env');

const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);

const getGeminiResponse = async (question) => {
    if (!env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is not configured.");
    }
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); // Or gemini-pro
        // Prompt engineering to ensure single-word answer
        const prompt = `Question: ${question}\nAnswer with strictly one word only. If the answer requires more, provide the most significant word.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        return text.trim();
    } catch (error) {
        console.error("Gemini API Error:", error);
        throw new Error("Failed to get response from AI service.");
    }
};

module.exports = { getGeminiResponse };
