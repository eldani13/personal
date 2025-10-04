import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function LearningPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Learning & Knowledge Repository</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Learning and knowledge management features will be implemented here, including course tracking, note-taking, and reading list management.</p>
      </CardContent>
    </Card>
  );
}
