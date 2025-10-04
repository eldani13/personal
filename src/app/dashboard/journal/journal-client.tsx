'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getJournalSummary } from './actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2 } from 'lucide-react';

const initialState = {
  message: null,
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
      Analyze Entries
    </Button>
  );
}

export function JournalClient() {
  const [state, formAction] = useFormState(getJournalSummary, initialState);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Daily Reflection</CardTitle>
          <CardDescription>
            Write down your thoughts, feelings, and events of the day. Our AI will help you find patterns and insights.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <Textarea
              name="entries"
              placeholder="Today was an interesting day..."
              rows={10}
              className="resize-none"
            />
            {state.errors?.entries && (
              <p className="text-sm text-destructive">{state.errors.entries.join(', ')}</p>
            )}
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      {state.data && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="font-headline text-primary">AI Summary</CardTitle>
              <CardDescription>A high-level overview of your entries.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">{state.data.summary}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-primary">Emotional Patterns</CardTitle>
              <CardDescription>Recurring emotions identified in your writing.</CardDescription>
            </CardHeader>
            <CardContent>
               <p className="text-foreground">{state.data.emotionPatterns}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-primary">Possible Explanations</CardTitle>
              <CardDescription>Potential reasons behind the emotional patterns.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">{state.data.possibleExplanations}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
