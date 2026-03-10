
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Eye, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-8">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg text-primary-foreground">
            <Eye className="h-6 w-6" />
          </div>
          <span className="font-headline font-bold text-xl text-primary tracking-tight">Focuslinks</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link 
            href="/" 
            className={cn(
              "transition-colors hover:text-primary",
              pathname === '/' ? "text-primary font-semibold" : "text-muted-foreground"
            )}
          >
            Home
          </Link>
          <Link 
            href="/courses" 
            className={cn(
              "transition-colors hover:text-primary",
              pathname.startsWith('/courses') ? "text-primary font-semibold" : "text-muted-foreground"
            )}
          >
            Courses
          </Link>
          <Link href="#" className="transition-colors hover:text-primary text-muted-foreground">Instructors</Link>
          <Link href="#" className="transition-colors hover:text-primary text-muted-foreground">Resources</Link>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="sm" className="hidden sm:flex border-primary text-primary hover:bg-primary/10">
            Sign In
          </Button>
          <Link href="/courses">
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Start Learning
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
