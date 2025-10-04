import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TasksPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Task Management</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Task management features will be implemented here, including creating, editing, and completing tasks, priorities, a Pomodoro timer, and productivity statistics.</p>
      </CardContent>
    </Card>
  );
}
