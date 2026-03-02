import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateOutreach(data: {
  name?: string;
  company?: string;
  context: string;
  goal: string;
}) {
  const prompt = `
    You are an expert sales copywriter. Generate a personalized cold outreach suite for a prospect.
    
    PROSPECT INFO:
    Name: ${data.name || 'Unknown'}
    Company: ${data.company || 'Unknown'}
    Context from Research: ${data.context}
    Goal of Outreach: ${data.goal}

    RULES:
    1. Tone: Human, professional, conversational, and direct. 
    2. Avoid AI clichés: No "I hope this finds you well", "In today's fast-paced world", "Unlock your potential".
    3. Length: Keep the email under 120 words.
    4. Focus: Specificity over flattery.
    
    OUTPUT JSON FORMAT ONLY:
    {
      "icebreaker": "One specific, natural sentence referencing their work/company",
      "subjectLines": ["Subject 1", "Subject 2", "Subject 3"],
      "emailBody": "Complete email body excluding subject",
      "linkedInMsg": "Short LinkedIn DM (max 300 chars)",
      "followUp": "Quick follow-up message for 3 days later",
      "personalizationScore": 0-100 (integer based on data quality)
    }
  `;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'system', content: 'You are a professional copywriter.' }, { role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  });

  return JSON.parse(response.choices[0].message.content || '{}');
}
