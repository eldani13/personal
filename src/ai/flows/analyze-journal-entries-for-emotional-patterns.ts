'use server';

/**
 * @fileOverview Analyzes journal entries for emotional patterns and generates explanations.
 *
 * - analyzeJournalEntries - A function that analyzes journal entries for emotional patterns.
 * - AnalyzeJournalEntriesInput - The input type for the analyzeJournalEntries function.
 * - AnalyzeJournalEntriesOutput - The return type for the analyzeJournalEntries function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeJournalEntriesInputSchema = z.object({
  journalEntries: z
    .string()
    .describe('A list of journal entries to analyze, separated by newlines.'),
});
export type AnalyzeJournalEntriesInput = z.infer<typeof AnalyzeJournalEntriesInputSchema>;

const AnalyzeJournalEntriesOutputSchema = z.object({
  emotionalPatterns: z
    .string()
    .describe('A summary of emotional patterns found in the journal entries.'),
  possibleExplanations: z
    .string()
    .describe('Possible explanations for the identified emotional patterns.'),
  summary: z.string().describe('A concise summary of the journal entries.'),
});
export type AnalyzeJournalEntriesOutput = z.infer<typeof AnalyzeJournalEntriesOutputSchema>;

export async function analyzeJournalEntries(input: AnalyzeJournalEntriesInput): Promise<AnalyzeJournalEntriesOutput> {
  return analyzeJournalEntriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeJournalEntriesPrompt',
  input: {schema: AnalyzeJournalEntriesInputSchema},
  output: {schema: AnalyzeJournalEntriesOutputSchema},
  prompt: `You are an AI assistant specializing in analyzing journal entries for emotional patterns.

  Analyze the following journal entries and identify recurring emotional patterns. Based on these patterns, generate possible explanations for the user's emotional state. Also create a summary of the journal entries.

  Journal Entries:
  {{journalEntries}}

  Respond in a structured format with emotional patterns, possible explanations, and a summary.

  emotionalPatterns:
  possibleExplanations:
  summary:`,
});

const analyzeJournalEntriesFlow = ai.defineFlow(
  {
    name: 'analyzeJournalEntriesFlow',
    inputSchema: AnalyzeJournalEntriesInputSchema,
    outputSchema: AnalyzeJournalEntriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
