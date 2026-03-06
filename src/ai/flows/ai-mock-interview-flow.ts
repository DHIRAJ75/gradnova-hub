
'use server';
/**
 * @fileOverview A Genkit flow for generating interactive professional interview questions.
 * Optimized for high-reliability with robust 5x retry logic and history context.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InterviewQuestionInputSchema = z.object({
  careerPath: z.string(),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional(),
});
export type InterviewQuestionInput = z.infer<typeof InterviewQuestionInputSchema>;

const safetySettings: any = [
  { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
  { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
  { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
  { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
  { category: 'HARM_CATEGORY_CIVIC_INTEGRITY', threshold: 'BLOCK_NONE' },
];

/**
 * Fetches a single unique interview question with aggressive exponential backoff for quota management.
 */
export async function getInterviewQuestion(input: InterviewQuestionInput): Promise<string> {
  const MAX_ATTEMPTS = 5;
  
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const { text } = await ai.generate({
        model: 'googleai/gemini-2.5-flash',
        system: `You are NOVA, an elite professional interviewer for GradNova AI. 
        Target Role: ${input.careerPath}
        
        CRITICAL RULES:
        1. Review the history provided.
        2. Provide exactly ONE NEW, unique, and challenging question.
        3. DO NOT repeat any questions from the history.
        4. OUTPUT: Provide ONLY the text of the question. No filler, no feedback.`,
        messages: (input.history || []).map(m => ({
          role: m.role,
          content: [{ text: m.content }]
        })),
        config: {
          safetySettings,
          temperature: 0.8,
        }
      });

      if (!text || text.trim().length === 0) throw new Error('EMPTY_RESPONSE');
      return text.trim();
    } catch (error: any) {
      const errorMessage = error?.message || String(error);
      const isQuotaError = 
        errorMessage.includes('429') || 
        errorMessage.includes('RESOURCE_EXHAUSTED') || 
        errorMessage.includes('quota') ||
        errorMessage.includes('limit');
      
      if (isQuotaError && attempt < MAX_ATTEMPTS) {
        const delay = Math.pow(2, attempt) * 800 + Math.random() * 400;
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      
      if (isQuotaError) throw new Error('QUOTA_EXCEEDED');
      if (attempt < MAX_ATTEMPTS) continue;
    }
  }
  return `For a ${input.careerPath} role, how do you handle high-pressure deadlines while maintaining quality?`;
}
