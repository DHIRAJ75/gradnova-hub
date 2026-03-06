
'use server';
/**
 * @fileOverview A high-resilience conversational AI chatbot named NOVA.
 * Optimized for continuous availability with aggressive 5x retry logic and token-efficient prompts.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const AIChatInputSchema = z.object({
  history: z.array(MessageSchema).optional().describe('The previous messages in the conversation.'),
  prompt: z.string().describe('The current user message.'),
});
export type AIChatInput = z.infer<typeof AIChatInputSchema>;

const AIChatOutputSchema = z.object({
  text: z.string().describe('The AI generated response text.'),
});
export type AIChatOutput = z.infer<typeof AIChatOutputSchema>;

export async function generateChatResponse(input: AIChatInput): Promise<AIChatOutput> {
  return aiChatGenerationFlow(input);
}

const aiChatGenerationFlow = ai.defineFlow(
  {
    name: 'aiChatGenerationFlow',
    inputSchema: AIChatInputSchema,
    outputSchema: AIChatOutputSchema,
  },
  async (input) => {
    const { history, prompt } = input;
    
    const messages: any[] = (history || []).map(m => ({
      role: m.role,
      content: [{ text: m.content }]
    }));

    const systemPrompt = "You are NOVA, an elite intelligence assistant for GradNova AI. Be professional, structured, and helpful. Focus on actionable career and academic advice. Keep responses concise and use bullet points for readability.";

    // AGGRESSIVE RETRY LOOP: 5 attempts to overcome 429/QUOTA errors
    const MAX_ATTEMPTS = 5;
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      try {
        const { text } = await ai.generate({
          system: systemPrompt,
          messages: [
            ...messages,
            { role: 'user', content: [{ text: prompt }] }
          ],
          config: {
            temperature: 0.7,
            topP: 0.9,
          }
        });

        if (!text) throw new Error('EMPTY_AI_RESPONSE');
        return { text };

      } catch (error: any) {
        const errorMessage = error?.message || String(error);
        const isQuotaError = 
          errorMessage.includes('429') || 
          errorMessage.includes('RESOURCE_EXHAUSTED') || 
          errorMessage.includes('quota') ||
          errorMessage.includes('limit') ||
          errorMessage.includes('too many requests');

        if (isQuotaError && attempt < MAX_ATTEMPTS) {
          // Jittered Exponential Backoff: Faster initial retries to catch available slots
          const delay = Math.pow(2, attempt) * 800 + Math.random() * 400;
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }

        if (isQuotaError) throw new Error('QUOTA_EXCEEDED');
        throw new Error(`AI_CHAT_ERROR: ${errorMessage}`);
      }
    }
    throw new Error('AI_CHAT_ERROR: Service unavailable after multiple high-resilience retries.');
  },
);
