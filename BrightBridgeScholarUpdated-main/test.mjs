import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
if (!apiKey) {
    console.error("Missing GOOGLE_GEMINI_API_KEY");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function testKey() {
    try {
        const modelParams = { model: "gemini-1.5-flash" };
        // Wait, let's just fetch the models using the fetch API since genAI doesn't easily expose list models
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        const data = await res.json();
        console.log("Models:", data.models?.map(m => m.name) || data);
    } catch (error) {
        console.error("Error listed models:", error);
    }
}

testKey();
