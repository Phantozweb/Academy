'use server';
/**
 * @fileOverview An AI agent that generates concise and engaging course abstracts.
 *
 * - generateCourseAbstract - A function that generates a course abstract.
 * - GenerateCourseAbstractInput - The input type for the generateCourseAbstract function.
 * - GenerateCourseAbstractOutput - The return type for the generateCourseAbstract function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateCourseAbstractInputSchema = z.object({
  title: z.string().describe('The title of the course.'),
  description: z.string().describe('A detailed description of the course content.'),
  learningObjectives: z.array(z.string()).optional().describe('A list of what participants will learn from the course.'),
  targetAudience: z.string().optional().describe('The intended audience for the course.'),
});
export type GenerateCourseAbstractInput = z.infer<typeof GenerateCourseAbstractInputSchema>;

const GenerateCourseAbstractOutputSchema = z.object({
  abstract: z.string().describe('A concise and engaging abstract for the course, designed to attract users and improve search engine visibility.'),
});
export type GenerateCourseAbstractOutput = z.infer<typeof GenerateCourseAbstractOutputSchema>;

export async function generateCourseAbstract(
  input: GenerateCourseAbstractInput
): Promise<GenerateCourseAbstractOutput> {
  return generateCourseAbstractFlow(input);
}

const generateAbstractPrompt = ai.definePrompt({
  name: 'generateCourseAbstractPrompt',
  input: { schema: GenerateCourseAbstractInputSchema },
  output: { schema: GenerateCourseAbstractOutputSchema },
  prompt: `You are an expert copywriter specializing in creating compelling course abstracts for educational platforms. Your goal is to generate a concise and engaging abstract for the following course. The abstract should be attractive to potential students and optimized for search engine visibility.\n\nCourse Title: {{{title}}}\nDetailed Course Description: {{{description}}}\n\n{{#if learningObjectives}}\nLearning Objectives:\n{{#each learningObjectives}}- {{{this}}}\n{{/each}}\n{{/if}}\n\n{{#if targetAudience}}\nTarget Audience: {{{targetAudience}}}\n{{/if}}\n\nBased on the information above, generate a concise and engaging abstract for this course. The abstract should highlight key benefits and appeal to the target audience.\n`,
});

const generateCourseAbstractFlow = ai.defineFlow(
  {
    name: 'generateCourseAbstractFlow',
    inputSchema: GenerateCourseAbstractInputSchema,
    outputSchema: GenerateCourseAbstractOutputSchema,
  },
  async (input) => {
    const { output } = await generateAbstractPrompt(input);
    if (!output) {
      throw new Error('Failed to generate course abstract.');
    }
    return output;
  }
);
