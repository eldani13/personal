'use client';

import { usePathname } from 'next/navigation';

function toTitleCase(str: string) {
  if (!str) return '';
  return str.replace(
    /\w\S*/g,
    (txt) => txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase()
  );
}

export function PageTitle() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);
  const title = segments.length > 1 ? toTitleCase(segments[segments.length - 1]) : 'Dashboard';

  return <h1 className="font-headline text-2xl">{title}</h1>;
}
