'use server';

import { summarizeJournalEntries } from '@/ai/flows/summarize-journal-entries';
import { z } from 'zod';

const journalSchema = z.object({
  entries: z.string().min(10, 'Please write at least 10 characters.'),
});

type State = {
  message?: string | null;
  data?: Awaited<ReturnType<typeof summarizeJournalEntries>> | null;
  errors?: {
    entries?: string[];
  };
};

export async function getJournalSummary(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = journalSchema.safeParse({
    entries: formData.get('entries'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your input.',
    };
  }
  
  const journalEntries = validatedFields.data.entries.split('\n').filter(entry => entry.trim() !== '');

  try {
    const result = await summarizeJournalEntries({ journalEntries });
    return { message: 'Analysis complete.', data: result };
  } catch (error) {
    console.error(error);
    return { message: 'An error occurred during analysis.' };
  }
}
