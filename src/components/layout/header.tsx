import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from './user-nav';
import { PageTitle } from './page-title';

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <div className="flex-1">
        <PageTitle />
      </div>
      <div className="hidden md:block">
        <UserNav />
      </div>
    </header>
  );
}
