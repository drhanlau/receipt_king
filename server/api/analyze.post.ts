import { GoogleGenerativeAI } from '@google/generative-ai';
import { readMultipartFormData } from 'h3';

export default defineEventHandler(async (event) => {
    const config = useRuntimeConfig();
    const apiKey = config.geminiApiKey || process.env.GEMINI_API_KEY;

    if (!apiKey) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Gemini API Key is missing.',
        });
    }

    const formData = await readMultipartFormData(event);
    if (!formData || formData.length === 0) {
        throw createError({
            statusCode: 400,
            statusMessage: 'No image uploaded.',
        });
    }

    const imagePart = formData.find((part) => part.name === 'image');
    if (!imagePart) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Image field is missing.',
        });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `
    Analyze this receipt image and extract the following information in JSON format:
    - merchantName: The name of the store/merchant.
    - date: The date of the transaction (YYYY-MM-DD format if possible).
    - totalAmount: The total amount paid.
    - items: An array of items purchased, each with 'description' and 'amount'.
    
    Return ONLY the JSON object. Do not include markdown code blocks.
  `;

    const image = {
        inlineData: {
            data: imagePart.data.toString('base64'),
            mimeType: imagePart.type || 'image/jpeg',
        },
    };

    try {
        const result = await model.generateContent([prompt, image]);
        const response = await result.response;
        const text = response.text();

        // Clean up potential markdown code blocks if Gemini adds them
        const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();

        return JSON.parse(jsonStr);
    } catch (error: any) {
        console.error('Gemini API Error:', error);
        throw createError({
            statusCode: 500,
            statusMessage: `Failed to analyze receipt: ${error.message}`,
        });
    }
});
