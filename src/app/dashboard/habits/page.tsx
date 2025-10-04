import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function HabitsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Habit Tracker</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Habit tracking features will be implemented here, including creating habits, tracking streaks, setting reminders, and gamification elements.</p>
      </CardContent>
    </Card>
  );
}
