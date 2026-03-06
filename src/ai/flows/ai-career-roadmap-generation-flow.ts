
'use server';
/**
 * @fileOverview A Genkit flow for generating personalized career roadmaps with enhanced 5x retry resilience.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AICareerRoadmapInputSchema = z.object({
  desiredCareerPath: z.string().describe('The desired career path.'),
  currentSkills: z.string().describe('Current skills.'),
  academicStanding: z.string().describe('Current academic standing.'),
});
export type AICareerRoadmapInput = z.infer<typeof AICareerRoadmapInputSchema>;

const AICareerRoadmapOutputSchema = z.object({
  overview: z.string(),
  recommendedSkills: z.array(z.string()),
  recommendedTools: z.array(z.string()),
  recommendedCertifications: z.array(z.string()),
  roadmap: z.array(z.object({
    stepTitle: z.string(),
    description: z.string(),
    durationEstimate: z.string(),
  })),
  projectSuggestions: z.object({
    beginner: z.array(z.string()),
    intermediate: z.array(z.string()),
    advanced: z.array(z.string()),
  }),
  internshipTips: z.array(z.string()),
  estimatedSalaryRange: z.string(),
});
export type AICareerRoadmapOutput = z.infer<typeof AICareerRoadmapOutputSchema>;

export async function generateAiCareerRoadmap(input: AICareerRoadmapInput): Promise<AICareerRoadmapOutput> {
  // AGGRESSIVE 5X RETRY ENGINE
  const MAX_ATTEMPTS = 5;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const {output} = await aiCareerRoadmapPrompt(input);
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
  throw new Error('Roadmap generation failed after high-resilience retries.');
}

const aiCareerRoadmapPrompt = ai.definePrompt({
  name: 'aiCareerRoadmapPrompt',
  input: {schema: AICareerRoadmapInputSchema},
  output: {schema: AICareerRoadmapOutputSchema},
  prompt: `You are NOVA, an expert counselor for GradNova AI.
Generate a professional, step-by-step career roadmap for a student aiming for:
Role: {{{desiredCareerPath}}}
Skills: {{{currentSkills}}}
Standing: {{{academicStanding}}}

Include specific project ideas and a realistic salary estimate.`,
});
