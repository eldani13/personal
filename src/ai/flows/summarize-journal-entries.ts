'use server';

/**
 * @fileOverview Summarizes journal entries using AI to identify patterns and themes.
 *
 * - summarizeJournalEntries - A function that summarizes journal entries.
 * - SummarizeJournalEntriesInput - The input type for the summarizeJournalEntries function.
 * - SummarizeJournalEntriesOutput - The return type for the summarizeJournalEntries function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeJournalEntriesInputSchema = z.object({
  journalEntries: z.array(z.string()).describe('An array of journal entries to summarize.'),
});
export type SummarizeJournalEntriesInput = z.infer<typeof SummarizeJournalEntriesInputSchema>;

const SummarizeJournalEntriesOutputSchema = z.object({
  summary: z.string().describe('A summary of the journal entries, highlighting key themes and patterns.'),
  emotionPatterns: z.string().describe('Identified patterns of emotion across the journal entries.'),
  possibleExplanations: z.string().describe('Possible explanations for the identified emotion patterns.'),
});
export type SummarizeJournalEntriesOutput = z.infer<typeof SummarizeJournalEntriesOutputSchema>;

export async function summarizeJournalEntries(input: SummarizeJournalEntriesInput): Promise<SummarizeJournalEntriesOutput> {
  return summarizeJournalEntriesFlow(input);
}

const summarizeJournalEntriesPrompt = ai.definePrompt({
  name: 'summarizeJournalEntriesPrompt',
  input: {schema: SummarizeJournalEntriesInputSchema},
  output: {schema: SummarizeJournalEntriesOutputSchema},
  prompt: `You are an AI assistant that helps users understand their emotions and how events in their lives are affecting them based on their journal entries.\n\nYou will receive an array of journal entries. Your task is to:
1.  Summarize the journal entries, highlighting key events, themes, and topics.\n2.  Identify any patterns of emotion that emerge across the entries. Be as specific as possible, citing examples from the entries.\n3.  Generate possible explanations for these emotion patterns, suggesting potential causes or contributing factors.\n\nJournal Entries:\n{{
#each journalEntries
}}{{@index}}: {{{this}}}\n{{\each}}
`,
});

const summarizeJournalEntriesFlow = ai.defineFlow(
  {
    name: 'summarizeJournalEntriesFlow',
    inputSchema: SummarizeJournalEntriesInputSchema,
    outputSchema: SummarizeJournalEntriesOutputSchema,
  },
  async input => {
    const {output} = await summarizeJournalEntriesPrompt(input);
    return output!;
  }
);
