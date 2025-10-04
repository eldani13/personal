import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function WellnessPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Health & Wellness Log</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Health and wellness logging features will be implemented here, including tracking for sleep, water intake, meals, exercise, and guided breathing exercises.</p>
      </CardContent>
    </Card>
  );
}
