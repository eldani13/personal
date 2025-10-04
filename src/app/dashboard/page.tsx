import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Frown, Meh, Smile } from 'lucide-react';
import Image from 'next/image';

export default function DashboardPage() {
  const motivationalImage = PlaceHolderImages.find((img) => img.id === 'motivation-1');

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card className="col-span-1 md:col-span-2">
        <CardHeader>
          <CardTitle className="font-headline">Motivation of the Day</CardTitle>
          <CardDescription>A little boost to get you started.</CardDescription>
        </CardHeader>
        <CardContent>
          {motivationalImage && (
            <div className="relative aspect-video w-full overflow-hidden rounded-lg">
              <Image
                src={motivationalImage.imageUrl}
                alt={motivationalImage.description}
                fill
                className="object-cover"
                data-ai-hint={motivationalImage.imageHint}
              />
            </div>
          )}
          <p className="mt-4 text-lg italic text-muted-foreground">
            "The secret of getting ahead is getting started."
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Mood Tracker</CardTitle>
          <CardDescription>How are you feeling today?</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-around">
          <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-accent md:h-16 md:w-16">
            <Smile className="h-8 w-8 text-green-500 md:h-10 md:w-10" />
          </Button>
          <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-accent md:h-16 md:w-16">
            <Meh className="h-8 w-8 text-yellow-500 md:h-10 md:w-10" />
          </Button>
          <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-accent md:h-16 md:w-16">
            <Frown className="h-8 w-8 text-red-500 md:h-10 md:w-10" />
          </Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Daily Agenda</CardTitle>
          <CardDescription>Your schedule for today.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No events scheduled.</p>
        </CardContent>
        <CardFooter>
          <Button>View Calendar</Button>
        </CardFooter>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Tasks</CardTitle>
          <CardDescription>Your top priorities.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No tasks due today.</p>
        </CardContent>
        <CardFooter>
          <Button>Manage Tasks</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Habit Tracker</CardTitle>
          <CardDescription>Your current streaks.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No habits tracked yet.</p>
        </CardContent>
        <CardFooter>
          <Button>View Habits</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
