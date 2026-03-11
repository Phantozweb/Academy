'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GraduationCap, Search, Menu } from 'lucide-react';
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
  { href: '/courses', label: 'Courses' },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full border-b bg-white px-4 md:px-8 z-50 sticky top-0">
      <div className="container mx-auto flex h-20 items-center justify-between">
        {/* Logo - Branding: Academy in black, focuslinks.in below */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="bg-primary p-2 rounded-xl text-primary-foreground shadow-sm">
            <GraduationCap className="h-7 w-7" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-headline font-extrabold text-2xl text-black tracking-tighter">Academy</span>
            <span className="text-[11px] font-semibold text-muted-foreground lowercase tracking-widest border-t border-muted/20">focuslinks.in</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-10 text-sm font-bold uppercase tracking-wide">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "transition-all hover:text-primary relative py-2",
                (link.href === '/' ? pathname === '/' : pathname.startsWith(link.href))
                  ? "text-primary after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary"
                  : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <Button variant="ghost" size="icon" className="hidden sm:flex text-muted-foreground hover:text-primary transition-colors">
            <Search className="h-5 w-5" />
          </Button>
          
          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="sm" className="border-primary/20 text-primary hover:bg-primary hover:text-white rounded-full px-6 font-bold transition-all">
              Student Login
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-primary">
                <Menu className="h-7 w-7" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px] border-l-primary/10">
              <SheetHeader className="mb-8 border-b pb-6">
                <SheetTitle className="text-left">
                  <div className="flex items-center gap-2">
                    <div className="bg-primary p-2 rounded-xl text-primary-foreground">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col leading-tight">
                      <span className="font-headline font-bold text-xl text-black">Academy</span>
                      <span className="text-[10px] font-medium text-muted-foreground lowercase tracking-tighter">focuslinks.in</span>
                    </div>
                  </div>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-lg font-bold p-3 rounded-xl transition-all uppercase tracking-wide",
                      (link.href === '/' ? pathname === '/' : pathname.startsWith(link.href))
                        ? "bg-primary text-white shadow-lg shadow-primary/20"
                        : "text-muted-foreground hover:bg-muted"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-8 mt-4 border-t space-y-4">
                  <Button variant="outline" className="w-full justify-center border-primary text-primary rounded-full h-12 font-bold uppercase tracking-wider">
                    Student Login
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
