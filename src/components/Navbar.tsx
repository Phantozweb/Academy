'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GraduationCap, Menu, ShieldCheck, LogOut, Key, ExternalLink, Loader2, Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { useAcademyAuth } from '@/hooks/use-academy-auth';
import { toast } from '@/hooks/use-toast';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/courses', label: 'Courses' },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [tempId, setTempId] = useState('');
  const { isVerified, verify, logout, userData, academyId, isLoading } = useAcademyAuth();

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await verify(tempId);
    if (success) {
      setIsVerifyOpen(false);
      setTempId('');
      toast({
        title: "Access Verified",
        description: `Welcome back, ${userData?.name || 'Professional'}.`,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Verification Failed",
        description: "Please enter a valid Focuslinks ID and try again.",
      });
    }
  };

  const joinDate = userData?.timestamp 
    ? new Date(userData.timestamp).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Unknown';

  return (
    <nav className="w-full border-b bg-white px-4 md:px-8 z-50 sticky top-0">
      <div className="container mx-auto flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="bg-primary p-2 rounded-xl text-primary-foreground shadow-sm">
            <GraduationCap className="h-7 w-7" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-headline font-extrabold text-2xl text-black tracking-tighter">Academy</span>
            <span className="text-[11px] font-semibold text-muted-foreground lowercase tracking-widest border-t border-muted/20">focuslinks.in</span>
          </div>
        </Link>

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

          {isVerified ? (
            <div className="flex items-center gap-4 pl-4 border-l">
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 rounded-lg border border-emerald-100 text-emerald-700">
                  <ShieldCheck className="h-3 w-3" />
                  <span className="text-[9px] font-black tracking-widest uppercase">Verified: {academyId}</span>
                </div>
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mt-1">
                  Member since {joinDate}
                </span>
              </div>
              <Button variant="ghost" size="icon" onClick={logout} className="text-muted-foreground hover:text-destructive">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Dialog open={isVerifyOpen} onOpenChange={setIsVerifyOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 text-white px-6 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-xl shadow-primary/10">
                  Verify Access
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] rounded-[2.5rem]">
                <DialogHeader className="space-y-4">
                  <DialogTitle className="text-2xl font-black text-primary uppercase tracking-tighter italic">Professional Verification</DialogTitle>
                  <DialogDescription className="text-muted-foreground font-medium">
                    Enter your Focuslinks ID to sync your professional profile and unlock Academy modules.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleVerify} className="space-y-6 py-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Focuslinks ID</Label>
                    <Input 
                      placeholder="IN2025..." 
                      value={tempId}
                      onChange={(e) => setTempId(e.target.value)}
                      disabled={isLoading}
                      className="h-14 rounded-2xl border-2 border-primary/10 bg-slate-50 font-black text-center text-lg focus:border-primary transition-all"
                    />
                  </div>
                  <div className="space-y-4">
                    <Button 
                      type="submit" 
                      disabled={isLoading}
                      className="w-full h-14 bg-primary text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/20"
                    >
                      {isLoading ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Verifying Profile...</>
                      ) : (
                        <>Unlock Academy <Key className="ml-2 h-4 w-4" /></>
                      )}
                    </Button>
                    <p className="text-center text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                      Don't have a Membership ID?{' '}
                      <a 
                        href="https://focuslinks.in/membership" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-secondary hover:underline inline-flex items-center gap-1"
                      >
                        Get it free here <ExternalLink className="h-3 w-3" />
                      </a>
                    </p>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>

        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary">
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
                {isVerified && userData && (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-primary/5 space-y-2 mb-4">
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest">{userData.name}</p>
                    <p className="text-[9px] font-medium text-muted-foreground truncate">{userData.email}</p>
                  </div>
                )}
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
                {!isVerified && (
                  <div className="space-y-4 pt-4 border-t">
                    <Button onClick={() => setIsVerifyOpen(true)} className="w-full h-14 bg-primary text-white font-black uppercase tracking-widest rounded-xl">
                      Verify Access
                    </Button>
                    <a 
                      href="https://focuslinks.in/membership" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block text-center text-[10px] font-black text-secondary uppercase tracking-[0.2em] hover:underline"
                    >
                      Get Membership ID
                    </a>
                  </div>
                )}
                {isVerified && (
                  <Button onClick={logout} variant="outline" className="w-full h-14 rounded-xl font-black uppercase tracking-widest border-red-100 text-red-600">
                    Sign Out <LogOut className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
