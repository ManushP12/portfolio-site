'use server';

import { generateProfessionalSummary } from '@/ai/flows/generate-professional-summary';

export async function getAiSummary(resumeText: string) {
  try {
    if (!resumeText.trim()) {
      return { summary: null, error: 'Resume text cannot be empty.' };
    }
    const result = await generateProfessionalSummary({ resumeData: resumeText });
    return { summary: result.professionalSummary, error: null };
  } catch (e) {
    console.error('Error generating AI summary:', e);
    return { summary: null, error: 'An unexpected error occurred while generating the summary. Please try again.' };
  }
}
