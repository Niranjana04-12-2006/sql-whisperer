require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Table names and columns mattum, data anuppa maattom
const schema = `
customers(id, name, area)
products(id, name, price)
orders(id, customer_id, product_id, quantity, order_date)
`;

async function askGemini(question) {
  const response = await ai.models.generateContent({
       model: 'gemini-3.5-flash-lite',
    contents: `You write SQLite queries.
Tables: ${schema}
order_date format is YYYY-MM-DD. All orders are from 2026.
The question may be in English, Tamil or Tanglish.
    Reply as JSON: {"sql": "one SELECT query", "explanation": code " 
    "one simple line in English"}
Question: ${question}`,
    config: { responseMimeType: 'application/json' }
  });
  return JSON.parse(response.text);
}

module.exports = askGemini;