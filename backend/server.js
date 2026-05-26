const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { Groq } = require('groq-sdk');

dotenv.config({ path: '../.env' }); // Load .env from root

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize Groq
const groqApiKey = process.env.GROQ_API_KEY || 'missing_api_key';
const groq = new Groq({
    apiKey: groqApiKey
});

// Helper function to call Groq
async function getGroqChatCompletion(messages, model = "llama-3.1-8b-instant") {
    try {
        const response = await groq.chat.completions.create({
            messages,
            model,
            temperature: 0.5,
            max_tokens: 1024,
        });
        return response.choices[0]?.message?.content || "";
    } catch (error) {
        console.error("Groq API Error:", error);
        throw error;
    }
}

// 1. AI Chat Panel API
app.post('/api/chat', async (req, res) => {
    try {
        const { messages, fileContext, language } = req.body;
        
        const systemMessage = {
            role: "system",
            content: `You are an expert AI coding assistant. 
            The user is currently working on a file in ${language}.
            Here is the current code in the file:
            \`\`\`${language}
            ${fileContext}
            \`\`\`
            Answer the user's questions strictly in the context of this code. Be concise and helpful.`
        };

        const apiMessages = [systemMessage, ...messages];
        
        const reply = await getGroqChatCompletion(apiMessages, "llama-3.3-70b-versatile");
        res.json({ reply });
    } catch (error) {
        res.status(500).json({ error: 'Failed to generate chat response' });
    }
});

// 2. Intent Mode API
app.post('/api/intent', async (req, res) => {
    try {
        const { code, language } = req.body;
        
        const prompt = `Analyze the following ${language} code. 
        1. Explain what the intent of this code is (what is it trying to do?).
        2. Provide optimization suggestions or improvements to make it cleaner, more efficient, or more idiomatic.
        
        Code:
        \`\`\`${language}
        ${code}
        \`\`\`
        
        Format your response clearly using Markdown.`;

        const reply = await getGroqChatCompletion([{ role: "user", content: prompt }], "llama-3.3-70b-versatile");
        res.json({ reply });
    } catch (error) {
        res.status(500).json({ error: 'Failed to analyze intent' });
    }
});

// 3. Memory / Decision Log API
app.post('/api/decision', async (req, res) => {
    try {
        const { highlightedCode, fileContext, language } = req.body;
        
        const prompt = `You are a senior software engineer documenting technical decisions.
        The user has highlighted the following ${language} code pattern in their file:
        
        Highlighted Code:
        \`\`\`${language}
        ${highlightedCode}
        \`\`\`
        
        Full File Context:
        \`\`\`${language}
        ${fileContext}
        \`\`\`
        
        Explain why this specific code pattern or approach might have been used here. What are the technical benefits or reasons for writing it this way? Be concise (1-3 paragraphs) and treat this as a technical log entry.`;

        const reply = await getGroqChatCompletion([{ role: "user", content: prompt }]);
        res.json({ reply });
    } catch (error) {
        res.status(500).json({ error: 'Failed to log decision' });
    }
});

app.listen(port, () => {
    console.lang = 'en';
    console.log(`Backend server running on http://localhost:${port}`);
});
