import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function FinancePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Personal Finance Tracker</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Personal finance tracking features will be implemented here, including income/expense logging, budget management, savings goals, and data visualization.</p>
      </CardContent>
    </Card>
  );
}
