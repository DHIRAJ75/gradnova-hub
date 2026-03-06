
'use server';
/**
 * @fileOverview A Genkit flow to generate resume content with enhanced 5x retry resilience.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIResumeContentGenerationInputSchema = z.object({
  targetCareer: z.string(),
  experiences: z.array(z.string()),
  achievements: z.array(z.string()),
});
export type AIResumeContentGenerationInput = z.infer<typeof AIResumeContentGenerationInputSchema>;

const AIResumeContentGenerationOutputSchema = z.object({
  professionalSummary: z.string(),
  keySkills: z.array(z.string()),
  resumeBulletPoints: z.array(z.string()),
});
export type AIResumeContentGenerationOutput = z.infer<typeof AIResumeContentGenerationOutputSchema>;

export async function generateResumeContent(input: AIResumeContentGenerationInput): Promise<AIResumeContentGenerationOutput> {
  // AGGRESSIVE 5X RETRY ENGINE
  const MAX_ATTEMPTS = 5;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const {output} = await aiResumeContentGenerationPrompt(input);
      if (!output) throw new Error('FAILED_GENERATION');
      return output;
    } catch (error: any) {
      const msg = error?.message || String(error);
      const isQuota = msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('quota') || msg.includes('limit');
      
      if (isQuota && attempt < MAX_ATTEMPTS) {
        // Jittered exponential backoff
        const delay = Math.pow(2, attempt) * 800 + Math.random() * 400;
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      if (isQuota) throw new Error('QUOTA_EXCEEDED');
      throw error;
    }
  }
  throw new Error('Resume generation failed after high-resilience retries.');
}

const aiResumeContentGenerationPrompt = ai.definePrompt({
  name: 'aiResumeContentGenerationPrompt',
  input: {schema: AIResumeContentGenerationInputSchema},
  output: {schema: AIResumeContentGenerationOutputSchema},
  prompt: `You are NOVA, an expert resume assistant for GradNova AI.
Tailor professional resume content for: {{{targetCareer}}}.
Focus on quantifiable achievements and impactful verbs.`,
});
