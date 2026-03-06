
'use server';
/**
 * @fileOverview A high-resilience AI Career Trend Analysis engine.
 * Uses ML to predict future market shifts with a 5x retry fallback.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerTrendSchema = z.object({
  name: z.string(),
  description: z.string(),
  growthPercentage: z.string(),
  reasons: z.array(z.string()),
  requiredSkills: z.array(z.string()).optional(),
  automationRisk: z.string().optional(),
});

const SpecificCareerAnalysisSchema = z.object({
  name: z.string(),
  forecast: z.string().describe('A 5-year outlook for this specific career.'),
  growthPercentage: z.string().describe('Estimated growth or decline percentage.'),
  demandLevel: z.enum(['Low', 'Moderate', 'High', 'Extreme']).describe('The projected market demand.'),
  recommendations: z.array(z.string()).describe('Actionable advice.'),
  keySkillsToAcquire: z.array(z.string()).optional(),
});

const AICareerRadarInputSchema = z.object({
  specificCareer: z.string().optional().describe('A specific career the user wants to analyze.'),
});
export type AICareerRadarInput = z.infer<typeof AICareerRadarInputSchema>;

const AICareerRadarOutputSchema = z.object({
  emergingCareers: z.array(CareerTrendSchema).describe('Careers expected to grow.'),
  decliningCareers: z.array(CareerTrendSchema).describe('Careers expected to decline or transform.'),
  globalSummary: z.string().describe('Overview of global economic and tech trends.'),
  specificCareerAnalysis: SpecificCareerAnalysisSchema.optional().describe('Analysis for the user-provided career.'),
});
export type AICareerRadarOutput = z.infer<typeof AICareerRadarOutputSchema>;

export async function generateCareerRadar(input: AICareerRadarInput = {}): Promise<AICareerRadarOutput> {
  return aiCareerRadarFlow(input);
}

const aiCareerRadarPrompt = ai.definePrompt({
  name: 'aiCareerRadarPrompt',
  input: {schema: AICareerRadarInputSchema},
  output: {schema: AICareerRadarOutputSchema},
  prompt: `You are NOVA, the Chief Intelligence Officer for GradNova AI.
Your mission is to analyze the global job market for the next 5 years using current socio-economic and technological trends.

1. ANALYZE emerging sectors driven by AI, Sustainability, and Health-Tech.
2. PREDICT declining roles due to automation and market saturation.
3. {{#if specificCareer}}PROVIDE A DEEP DIVE into the "{{{specificCareer}}}" role.{{/if}}

Focus on highly accurate growth percentages and actionable skill requirements.`,
});

const aiCareerRadarFlow = ai.defineFlow(
  {
    name: 'aiCareerRadarFlow',
    inputSchema: AICareerRadarInputSchema,
    outputSchema: AICareerRadarOutputSchema,
  },
  async (input) => {
    const MAX_ATTEMPTS = 5;
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      try {
        const {output} = await aiCareerRadarPrompt(input);
        if (!output) throw new Error('EMPTY_ML_OUTPUT');
        return output;
      } catch (error: any) {
        const msg = error?.message || String(error);
        const isQuota = msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('quota') || msg.includes('limit');
        
        if (isQuota && attempt < MAX_ATTEMPTS) {
          // Jittered backoff: 800ms, 1600ms, 3200ms...
          const delay = Math.pow(2, attempt) * 800 + Math.random() * 400;
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }
        if (isQuota) throw new Error('QUOTA_EXCEEDED');
        throw error;
      }
    }
    throw new Error('Intelligence scan failed after multiple retry attempts.');
  },
);
