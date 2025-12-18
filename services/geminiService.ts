import { GoogleGenAI } from "@google/genai";
import { Customer } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateCustomerInsights = async (customer: Customer): Promise<{ summary: string; actions: string[] }> => {
  if (!apiKey) {
    return {
      summary: "API Key not configured. Using fallback insight logic.",
      actions: ["Check config", "Verify API Key", "Retry"]
    };
  }

  const prompt = `
    Analyze the following customer health metrics for "${customer.name}".
    
    Data:
    - Overall Health Score: ${customer.healthScore} (Trend: ${customer.healthScoreTrend.direction})
    - CSAT: ${customer.relationship.csat}
    - NPS: ${customer.relationship.nps}
    - Sentiment: ${customer.relationship.sentiment}
    - MRR: $${customer.financial.mrr}
    - Open Tickets: ${customer.support.openTickets}
    - Escalations: ${customer.support.escalations}

    Provide:
    1. A concise 2-sentence executive summary of their status.
    2. Exactly 3 distinct, actionable bullet points for the Account Manager.

    Output format MUST be JSON:
    {
      "summary": "...",
      "actions": ["Action 1", "Action 2", "Action 3"]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);
    return {
      summary: data.summary || "Unable to generate summary.",
      actions: data.actions || ["Review detailed metrics manually."]
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      summary: "AI analysis unavailable at this moment.",
      actions: ["Review support tickets", "Schedule quarterly business review", "Check invoice status"]
    };
  }
};
