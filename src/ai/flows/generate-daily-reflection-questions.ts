'use server';

/**
 * @fileOverview Generates tailored daily reflection questions for users.
 *
 * - generateDailyReflectionQuestions - A function that generates daily reflection questions.
 * - GenerateDailyReflectionQuestionsInput - The input type for the generateDailyReflectionQuestions function.
 * - GenerateDailyReflectionQuestionsOutput - The return type for the generateDailyReflectionQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDailyReflectionQuestionsInputSchema = z.object({
  mood: z.string().describe('The user\'s mood for the day.'),
  activities: z.string().describe('A description of the user\'s activities for the day.'),
});
export type GenerateDailyReflectionQuestionsInput = z.infer<typeof GenerateDailyReflectionQuestionsInputSchema>;

const GenerateDailyReflectionQuestionsOutputSchema = z.object({
  questions: z.array(z.string()).describe('A list of tailored reflection questions for the user.'),
});
export type GenerateDailyReflectionQuestionsOutput = z.infer<typeof GenerateDailyReflectionQuestionsOutputSchema>;

export async function generateDailyReflectionQuestions(
  input: GenerateDailyReflectionQuestionsInput
): Promise<GenerateDailyReflectionQuestionsOutput> {
  return generateDailyReflectionQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDailyReflectionQuestionsPrompt',
  input: {schema: GenerateDailyReflectionQuestionsInputSchema},
  output: {schema: GenerateDailyReflectionQuestionsOutputSchema},
  prompt: `You are an AI assistant designed to generate daily reflection questions for users.

  Based on the user's mood and activities for the day, create a list of questions to help them reflect on their experiences and emotions.

  Mood: {{{mood}}}
  Activities: {{{activities}}}

  Here are some questions:
  `,
});

const generateDailyReflectionQuestionsFlow = ai.defineFlow(
  {
    name: 'generateDailyReflectionQuestionsFlow',
    inputSchema: GenerateDailyReflectionQuestionsInputSchema,
    outputSchema: GenerateDailyReflectionQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
