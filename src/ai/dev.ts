import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-journal-entries.ts';
import '@/ai/flows/generate-daily-reflection-questions.ts';
import '@/ai/flows/analyze-journal-entries-for-emotional-patterns.ts';