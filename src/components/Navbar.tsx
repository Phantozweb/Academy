'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GraduationCap, Search, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/courses', label: 'Course Catalog' },
  { href: '#', label: 'Instructors' },
  { href: '#', label: 'CME Credits' },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-8">
      <div className="container mx-auto flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="bg-primary p-1.5 rounded-lg text-primary-foreground">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-headline font-bold text-lg text-primary tracking-tight">Focuslinks</span>
            <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Academy</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "transition-colors hover:text-primary",
                (link.href === '/' ? pathname === '/' : pathname.startsWith(link.href))
                  ? "text-primary font-semibold"
                  : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <Button variant="ghost" size="icon" className="hidden sm:flex text-muted-foreground hover:text-primary">
            <Search className="h-5 w-5" />
          </Button>
          
          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary/10 rounded-full px-5">
              Student Login
            </Button>
            <Link href="/courses">
              <Button size="sm" className="bg-primary hover:bg-primary/90 rounded-full px-5">
                Start Learning
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-primary">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px] border-l-primary/10">
              <SheetHeader className="mb-8 border-b pb-4">
                <SheetTitle className="text-left">
                  <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                    <div className="bg-primary p-1.5 rounded-lg text-primary-foreground">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col leading-none">
                      <span className="font-headline font-bold text-lg text-primary tracking-tight">Focuslinks</span>
                      <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Academy</span>
                    </div>
                  </Link>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-base font-medium p-2 rounded-lg transition-colors",
                      (link.href === '/' ? pathname === '/' : pathname.startsWith(link.href))
                        ? "bg-primary/5 text-primary font-bold"
                        : "text-muted-foreground hover:bg-muted"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-6 mt-4 border-t space-y-3">
                  <Button variant="outline" className="w-full justify-center border-primary text-primary rounded-full">
                    Student Login
                  </Button>
                  <Link href="/courses" onClick={() => setIsOpen(false)} className="block">
                    <Button className="w-full bg-primary hover:bg-primary/90 rounded-full">
                      Start Learning
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
