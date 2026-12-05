import "dotenv/config"
const apiKey = process.env.GEMINI_API_KEY;

if(!apiKey) {
    throw new Error("Gemini Api key is missing");
}


export const env = {
    geminiApikey: apiKey
};