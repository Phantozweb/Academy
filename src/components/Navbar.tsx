'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  GraduationCap, 
  Menu, 
  ShieldCheck, 
  LogOut, 
  Key, 
  ExternalLink, 
  Loader2, 
  Calendar, 
  User, 
  ChevronDown, 
  Clock, 
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { useAcademyAuth } from '@/hooks/use-academy-auth';
import { toast } from '@/hooks/use-toast';
import { formatDistanceToNow } from 'date-fns';
import { courses } from '@/lib/courses';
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
  const [isProgressOpen, setIsProgressOpen] = useState(false);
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

  const membershipDuration = userData?.timestamp 
    ? formatDistanceToNow(new Date(userData.timestamp), { addSuffix: false })
    : null;

  const userInitials = userData?.name
    ? userData.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    : '??';

  const getCourseProgress = (courseId: string, totalSlides: number) => {
    if (typeof window === 'undefined') return 0;
    const savedSlide = localStorage.getItem(`academy-slide-progress-${courseId}`);
    const isCompleted = localStorage.getItem(`academy-completed-${courseId}`) === "true";
    
    if (isCompleted) return 100;
    if (!savedSlide) return 0;
    
    const currentSlide = parseInt(savedSlide, 10);
    return Math.round((currentSlide / totalSlides) * 100);
  };

  return (
    <nav className="w-full border-b bg-white px-4 md:px-8 z-50 sticky top-0">
      <div className="container mx-auto flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="bg-primary p-2 rounded-xl text-primary-foreground shadow-sm">
            <GraduationCap className="h-7 w-7" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-headline font-extrabold text-2xl text-black tracking-tighter uppercase italic">Academy</span>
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

          {isVerified && userData ? (
            <div className="flex items-center gap-4 pl-8 border-l">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-12 w-auto flex items-center gap-3 px-3 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-primary/10">
                    <div className="flex flex-col items-end text-right">
                      <span className="text-[11px] font-black uppercase tracking-tighter text-primary truncate max-w-[120px]">{userData.name}</span>
                      <span className="text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest">Verified Member</span>
                    </div>
                    <Avatar className="h-9 w-9 border-2 border-primary/10 shadow-sm">
                      <AvatarFallback className="bg-primary text-white text-[11px] font-black">
                        {userInitials}
                      </AvatarFallback>
                    </Avatar>
                    <ChevronDown className="h-4 w-4 text-muted-foreground/40" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-72 rounded-[2rem] p-3 mt-2 shadow-2xl border-primary/5 bg-white" align="end">
                  <DropdownMenuLabel className="font-normal p-4">
                    <div className="flex flex-col space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <p className="text-sm font-black text-primary uppercase leading-tight tracking-tighter italic">{userData.name}</p>
                          <p className="text-[10px] text-muted-foreground font-bold truncate lowercase">{userData.email}</p>
                        </div>
                        <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full border border-emerald-100 shadow-sm">
                          <BadgeCheck className="h-3 w-3" />
                          <span className="text-[8px] font-black uppercase tracking-widest">Verified</span>
                        </div>
                      </div>
                      <div className="pt-2 flex items-center gap-2">
                         <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 w-[100%]"></div>
                         </div>
                         <span className="text-[8px] font-black text-muted-foreground/60 uppercase">Identity Authenticated</span>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-primary/5 mx-2" />
                  <div className="p-3 space-y-3">
                    <Button 
                      onClick={() => setIsProgressOpen(true)}
                      className="w-full h-12 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-primary/5 text-primary flex items-center justify-between px-4 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <TrendingUp className="h-4 w-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest">My Progress</span>
                      </div>
                      <ChevronDown className="h-3 w-3 -rotate-90 opacity-40" />
                    </Button>

                    <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                          <ShieldCheck className="h-4 w-4" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[8px] font-black text-muted-foreground uppercase tracking-widest">Membership ID</span>
                          <span className="text-[10px] font-black text-primary uppercase tracking-tight">{academyId}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <DropdownMenuSeparator className="bg-primary/5 mx-2" />
                  <div className="p-2">
                    <DropdownMenuItem onClick={logout} className="p-3 text-red-600 focus:text-red-700 focus:bg-red-50 rounded-2xl cursor-pointer group transition-colors">
                      <LogOut className="mr-3 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                      <span className="font-black uppercase tracking-widest text-[10px]">Sign Out of Portal</span>
                    </DropdownMenuItem>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <Dialog open={isVerifyOpen} onOpenChange={setIsVerifyOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 text-white px-6 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-xl shadow-primary/10 h-11">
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

        {/* Progress Dialog */}
        <Dialog open={isProgressOpen} onOpenChange={setIsProgressOpen}>
          <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] p-0 overflow-hidden">
            <div className="bg-primary p-8 text-white relative">
              <div className="absolute top-0 right-0 w-32 h-full bg-white/5 skew-x-12 translate-x-10"></div>
              <DialogHeader className="relative z-10 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20">
                    <TrendingUp className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="flex flex-col text-left">
                    <DialogTitle className="text-2xl font-black uppercase tracking-tighter italic">My Learning Portal</DialogTitle>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-200">Clinical Advancement Tracking</p>
                  </div>
                </div>
              </DialogHeader>
            </div>
            
            <div className="p-8 space-y-6 bg-white">
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {courses.map((course) => {
                  const progress = getCourseProgress(course.id, course.totalSlides);
                  const isCompleted = progress === 100;
                  
                  return (
                    <div key={course.id} className="p-6 rounded-[2rem] border border-primary/5 bg-slate-50/50 space-y-4 group transition-all hover:border-primary/20">
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1 min-w-0">
                          <h4 className="text-sm font-black text-primary uppercase tracking-tight leading-tight italic truncate">
                            {course.title}
                          </h4>
                          <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">
                            {course.category} Module
                          </p>
                        </div>
                        {isCompleted ? (
                          <div className="h-10 w-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100 shadow-sm animate-in zoom-in">
                            <CheckCircle2 className="h-5 w-5" />
                          </div>
                        ) : (
                          <div className="text-right">
                            <span className="text-xs font-black text-primary italic">{progress}%</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className={cn(
                              "h-full transition-all duration-1000 ease-out",
                              isCompleted ? "bg-emerald-500" : "bg-primary"
                            )}
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                        <div className="flex items-center justify-between text-[8px] font-black uppercase tracking-widest text-muted-foreground/60">
                          <span>Progress Status</span>
                          <span>{isCompleted ? 'Module Certified' : `${progress}% Complete`}</span>
                        </div>
                      </div>

                      <Link href={`/courses/${course.id}`} onClick={() => setIsProgressOpen(false)}>
                        <Button variant="ghost" className="w-full h-10 rounded-xl mt-2 text-[9px] font-black uppercase tracking-widest text-primary hover:bg-white border border-transparent hover:border-primary/10 group-hover:bg-white">
                          {isCompleted ? "Review Masterclass" : "Resume Learning"} <ArrowRight className="ml-2 h-3 w-3" />
                        </Button>
                      </Link>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-center gap-3">
                <ShieldCheck className="h-4 w-4 text-secondary" />
                <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em]">Verified Academic Records</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary">
                <Menu className="h-7 w-7" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px] border-l-primary/10 p-0">
              <SheetHeader className="p-6 border-b">
                <SheetTitle className="text-left">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary p-2 rounded-xl text-primary-foreground">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col leading-tight">
                      <span className="font-headline font-bold text-xl text-black uppercase tracking-tighter italic">Academy</span>
                      <span className="text-[10px] font-medium text-muted-foreground lowercase tracking-tighter">focuslinks.in</span>
                    </div>
                  </div>
                </SheetTitle>
              </SheetHeader>
              
              <div className="flex flex-col p-6 space-y-6">
                {isVerified && userData ? (
                  <div className="p-5 rounded-3xl bg-slate-50 border border-primary/5 flex items-center gap-4">
                    <Avatar className="h-12 w-12 border-2 border-white shadow-md">
                      <AvatarFallback className="bg-primary text-white font-black text-sm">
                        {userInitials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-grow">
                      <p className="text-xs font-black text-primary uppercase tracking-tight truncate italic">{userData.name}</p>
                      <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">Verified Member</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 rounded-3xl bg-primary/5 border border-dashed border-primary/20 text-center space-y-3">
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest">Limited Access</p>
                    <p className="text-[9px] font-medium text-muted-foreground uppercase leading-relaxed">Enter your ID to unlock the full Academy experience.</p>
                  </div>
                )}

                <div className="flex flex-col space-y-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "text-sm font-black p-4 rounded-2xl transition-all uppercase tracking-widest flex items-center justify-between group",
                        (link.href === '/' ? pathname === '/' : pathname.startsWith(link.href))
                          ? "bg-primary text-white shadow-xl shadow-primary/20"
                          : "text-muted-foreground hover:bg-slate-50"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                  {isVerified && (
                    <Button 
                      onClick={() => { setIsOpen(false); setIsProgressOpen(true); }}
                      variant="ghost"
                      className="text-sm font-black p-4 h-auto rounded-2xl transition-all uppercase tracking-widest flex items-center justify-start gap-4 text-muted-foreground hover:bg-slate-50"
                    >
                      <TrendingUp className="h-4 w-4" /> My Progress
                    </Button>
                  )}
                </div>

                {!isVerified ? (
                  <div className="space-y-4 pt-6 border-t">
                    <Button onClick={() => { setIsOpen(false); setIsVerifyOpen(true); }} className="w-full h-14 bg-primary text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/10">
                      Verify My Access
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
                ) : (
                  <div className="space-y-4 pt-6 border-t">
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-slate-50 p-3 rounded-2xl text-center">
                        <p className="text-[8px] font-black text-muted-foreground uppercase tracking-widest mb-1">ID</p>
                        <p className="text-[9px] font-black text-primary uppercase">{academyId}</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-2xl text-center">
                        <p className="text-[8px] font-black text-muted-foreground uppercase tracking-widest mb-1">Tenure</p>
                        <p className="text-[9px] font-black text-primary uppercase">{membershipDuration}</p>
                      </div>
                    </div>
                    <Button onClick={logout} variant="outline" className="w-full h-14 rounded-2xl font-black uppercase tracking-widest border-red-100 text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors">
                      Sign Out <LogOut className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
