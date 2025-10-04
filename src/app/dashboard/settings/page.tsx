import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Personal Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">User settings features will be implemented here, including theme selection, dashboard customization, and data import/export options.</p>
      </CardContent>
    </Card>
  );
}
