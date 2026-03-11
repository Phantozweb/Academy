'use client';

import { useState, use, useEffect } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { courses } from '@/lib/courses';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { SlidePlayer } from '@/components/SlidePlayer';
import { CountdownTimer } from '@/components/CountdownTimer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { 
  Clock, 
  BarChart, 
  ChevronRight, 
  CheckCircle2, 
  FileText,
  Users,
  Award,
  Calendar,
  ShieldCheck,
  Target,
  BookOpen,
  Info,
  Layers,
  Sparkles,
  AlertCircle,
  BellRing,
  Send
} from 'lucide-react';

export default function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const course = courses.find(c => c.id === id);
  const [isReserveOpen, setIsReserveOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Attempt to register a dummy service worker to support showNotification on mobile
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Silent catch: sw.js might not exist, but some browsers need a registration attempt
      });
    }
  }, []);

  if (!course) {
    notFound();
  }

  async function handleReservation(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    let permission: NotificationPermission = "default";
    
    if ("Notification" in window) {
      permission = await Notification.requestPermission();
      if (permission === "granted") {
        toast({
          title: "Permission Granted",
          description: "Notification test starting... Wait 5 seconds.",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Permission Denied",
          description: "Please allow notifications in your browser settings to receive alerts.",
        });
      }
    } else {
      toast({
        variant: "destructive",
        title: "Unsupported Browser",
        description: "Your browser doesn't support push notifications.",
      });
    }

    // 5-second delay for testing
    setTimeout(async () => {
      setIsSubmitting(false);
      setIsReserveOpen(false);
      
      if (permission === "granted") {
        const title = "Focuslinks Academy";
        const options = {
          body: `Confirmed: Your spot for "${course.title}" is reserved. We'll alert you again on March 28!`,
          icon: "https://picsum.photos/seed/focus/128/128",
          badge: "https://picsum.photos/seed/focus/128/128",
          tag: "launch-reservation"
        };

        try {
          // Attempt standard constructor (Works on most desktops)
          new Notification(title, options);
        } catch (err) {
          // Fallback for browsers (like mobile Chrome) that require ServiceWorkerRegistration
          if ('serviceWorker' in navigator) {
            try {
              const registration = await navigator.serviceWorker.ready;
              if (registration && 'showNotification' in registration) {
                await registration.showNotification(title, options);
              }
            } catch (swErr) {
              console.error("ServiceWorker notification failed:", swErr);
            }
          }
        }
      }

      toast({
        title: "Spot Reserved!",
        description: "Registration confirmed. You'll receive an alert on launch day.",
      });
    }, 5000);
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <section className="bg-primary pt-12 pb-24 px-4 md:px-8 border-b border-primary/10">
        <div className="container mx-auto">
          <div className="flex items-center gap-2 text-sm text-blue-100/60 mb-8 overflow-hidden whitespace-nowrap">
            <Link href="/" className="hover:text-white transition-colors shrink-0">Home</Link>
            <ChevronRight className="h-3 w-3 shrink-0" />
            <Link href="/courses" className="hover:text-white transition-colors shrink-0">Courses</Link>
            <ChevronRight className="h-3 w-3 shrink-0" />
            <span className="text-white font-bold truncate">{course.title}</span>
          </div>

          <div className="max-w-4xl space-y-6 text-center md:text-left">
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[10px] px-4 py-1">
                MASTERCLASS
              </Badge>
              <Badge variant="outline" className="border-blue-400/30 text-blue-100 font-bold uppercase tracking-[0.2em] text-[10px]">
                Professional Series
              </Badge>
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] uppercase tracking-tighter">
              {course.title}
            </h1>
            
            <p className="text-lg md:text-xl text-blue-100/80 font-medium max-w-2xl mx-auto md:mx-0 leading-relaxed">
              {course.shortDescription}
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-white/70 text-xs font-black uppercase tracking-widest">
                <Clock className="h-4 w-4 text-secondary" /> {course.duration} Masterclass
              </div>
              <div className="flex items-center gap-2 text-white/70 text-xs font-black uppercase tracking-widest">
                <BarChart className="h-4 w-4 text-secondary" /> {course.level} Level
              </div>
              <div className="flex items-center gap-2 text-white/70 text-xs font-black uppercase tracking-widest">
                <Award className="h-4 w-4 text-secondary" /> Certification
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-8 -mt-12 pb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8 w-full min-w-0">
            <div className="w-full shadow-2xl rounded-[2.5rem] overflow-hidden bg-black border-4 border-white">
              <SlidePlayer />
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="bg-white p-1 rounded-2xl border shadow-sm h-14 md:h-16 w-full grid grid-cols-3 mb-6 overflow-hidden">
                <TabsTrigger value="overview" className="rounded-xl font-black uppercase tracking-widest text-[9px] md:text-xs data-[state=active]:bg-primary data-[state=active]:text-white">
                  <Info className="h-3.5 w-3.5 mr-2 hidden sm:block" /> Overview
                </TabsTrigger>
                <TabsTrigger value="curriculum" className="rounded-xl font-black uppercase tracking-widest text-[9px] md:text-xs data-[state=active]:bg-primary data-[state=active]:text-white">
                  <Layers className="h-3.5 w-3.5 mr-2 hidden sm:block" /> Curriculum
                </TabsTrigger>
                <TabsTrigger value="outcomes" className="rounded-xl font-black uppercase tracking-widest text-[9px] md:text-xs data-[state=active]:bg-primary data-[state=active]:text-white">
                  <Target className="h-3.5 w-3.5 mr-2 hidden sm:block" /> Outcomes
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-8 outline-none animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-primary/5 shadow-xl space-y-10">
                  <div className="space-y-4">
                    <h2 className="text-2xl md:text-3xl font-black text-primary uppercase tracking-tighter">About This Masterclass</h2>
                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-medium">
                      {course.longDescription}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 md:p-8 rounded-3xl bg-slate-50 border border-primary/5 space-y-4 hover:border-primary/20 transition-all group">
                      <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary transition-transform group-hover:scale-110">
                        <Target className="h-6 w-6" />
                      </div>
                      <h3 className="font-black text-primary uppercase text-sm tracking-tight">Strategic Objective</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Transform clinical expertise into professional authority within your local health community.
                      </p>
                    </div>
                    <div className="p-6 md:p-8 rounded-3xl bg-slate-50 border border-primary/5 space-y-4 hover:border-secondary/20 transition-all group">
                      <div className="h-12 w-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary transition-transform group-hover:scale-110">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <h3 className="font-black text-primary uppercase text-sm tracking-tight">Evidence Based</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Built on real-world clinical data and professional identity research for optometrists.
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="curriculum" className="space-y-6 outline-none animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="space-y-4">
                  {course.curriculum.map((item, i) => (
                    <div key={i} className={`group relative p-6 md:p-8 rounded-[2rem] border transition-all duration-300 ${item.isLocked ? 'bg-muted/40 border-dashed border-muted-foreground/30' : 'bg-white border-primary/10 shadow-lg hover:shadow-primary/5 hover:border-primary/30'}`}>
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-start gap-5 min-w-0 flex-1">
                          <div className={cn(
                            "h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 shadow-inner transition-all duration-500",
                            item.isLocked ? 'bg-muted text-muted-foreground' : 'bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white'
                          )}>
                            <span className="font-black text-lg">{i + 1}</span>
                          </div>
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center flex-wrap gap-2 mb-1">
                              <span className={cn("text-[9px] font-black uppercase tracking-[0.2em]", item.isLocked ? "text-muted-foreground" : "text-secondary")}>
                                {item.duration} Audio Sync
                              </span>
                              {item.isLocked && <Badge variant="secondary" className="text-[7px] font-black h-4 px-2 tracking-widest">LOCKED</Badge>}
                              {!item.isLocked && <Badge className="bg-emerald-500 text-[7px] font-black h-4 px-2 tracking-widest">ACTIVE</Badge>}
                            </div>
                            <h3 className={cn("font-black text-lg md:text-xl uppercase tracking-tighter truncate md:whitespace-normal", item.isLocked ? 'text-muted-foreground/60' : 'text-primary')}>
                              {item.title}
                            </h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>
                        {item.isLocked && (
                          <div className="hidden md:flex flex-col items-center gap-2 opacity-30">
                            <ShieldCheck className="h-6 w-6" />
                            <span className="text-[8px] font-black uppercase">Progression Required</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="outcomes" className="space-y-8 outline-none animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="bg-slate-900 text-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl space-y-8">
                  <div className="space-y-2">
                    <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-secondary">Verified Growth Outcomes</h2>
                    <p className="text-slate-400 font-medium">Upon successful completion, the modern optometrist will be equipped with:</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {course.objectives.map((obj, i) => (
                      <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                        <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                        <span className="text-sm font-bold text-slate-100 leading-snug">{obj}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center gap-6 justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                        <Award className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="text-xs font-black uppercase tracking-widest">Professional Credential</div>
                        <div className="text-slate-400 text-[10px] font-bold">Shareable LinkedIn Certification</div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:col-span-4 space-y-6 w-full">
            <div className="sticky top-24 space-y-6">
              <Card className="shadow-2xl border-primary/10 overflow-hidden rounded-[2.5rem] bg-white">
                <CardHeader className="bg-primary text-white p-10 text-center space-y-4 relative">
                  <div className="absolute top-4 right-4 text-white/10">
                    <Sparkles className="h-12 w-12 animate-pulse" />
                  </div>
                  <div className="text-[10px] font-black text-blue-200 uppercase tracking-[0.3em]">Founding Cohort Offer</div>
                  <div className="space-y-1">
                    <div className="text-5xl font-black text-secondary uppercase italic">Free</div>
                    <p className="text-blue-100/60 text-[9px] font-bold uppercase tracking-widest">For Focuslinks Members Only</p>
                  </div>
                  <div className="pt-6 border-t border-white/10">
                    <p className="text-[9px] uppercase font-black text-secondary mb-3 tracking-[0.2em]">Cohort Launch Countdown</p>
                    <CountdownTimer />
                  </div>
                </CardHeader>
                <CardContent className="p-10 space-y-8">
                  <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-600 shrink-0" />
                    <p className="text-[10px] font-bold text-amber-900 leading-relaxed uppercase tracking-tight">
                      Limited Time: Free access ends soon. Course moves to paid section after March 28 launch. 
                      <span className="block mt-1 font-black underline italic">First come, first served.</span>
                    </p>
                  </div>

                  <div className="space-y-5">
                    {[
                      { icon: <Award className="h-4 w-4" />, label: "Certification", val: "Professional" },
                      { icon: <Calendar className="h-4 w-4" />, label: "Starts On", val: "March 28, 2026" },
                      { icon: <FileText className="h-4 w-4" />, label: "Resource Kit", val: "Included" },
                      { icon: <Users className="h-4 w-4" />, label: "Seat Limit", val: "Limited" }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground flex items-center gap-3 font-bold">
                          <span className="text-secondary">{item.icon}</span> {item.label}
                        </span>
                        <span className="font-black text-primary uppercase text-[10px] tracking-widest">{item.val}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="space-y-3">
                    <Dialog open={isReserveOpen} onOpenChange={setIsReserveOpen}>
                      <DialogTrigger asChild>
                        <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 h-16 rounded-2xl text-base shadow-xl shadow-secondary/20 font-black transition-all hover:scale-[1.02] active:scale-95 uppercase tracking-widest">
                          Reserve Your Spot
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px] rounded-[2rem] border-primary/10">
                        <DialogHeader className="space-y-3">
                          <DialogTitle className="text-2xl font-black text-primary uppercase tracking-tighter">
                            Join the Launch Cohort
                          </DialogTitle>
                          <DialogDescription className="text-muted-foreground font-medium">
                            Register your interest to secure free access before the March 28 launch. We'll notify you via your browser as soon as the doors open.
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleReservation} className="space-y-6 py-4">
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Full Name</Label>
                              <Input id="name" placeholder="Dr. Jane Doe" required className="h-12 rounded-xl border-primary/10 bg-slate-50 font-bold" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Professional Email</Label>
                              <Input id="email" type="email" placeholder="jane@clinic.com" required className="h-12 rounded-xl border-primary/10 bg-slate-50 font-bold" />
                            </div>
                          </div>
                          
                          <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex items-start gap-3">
                            <BellRing className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            <p className="text-[10px] font-bold text-primary leading-relaxed uppercase tracking-tight">
                              By reserving, you agree to receive a browser notification on launch day to ensure you don't miss the free access window.
                            </p>
                          </div>

                          <Button type="submit" disabled={isSubmitting} className="w-full h-14 bg-primary text-white font-black uppercase tracking-widest rounded-xl shadow-lg shadow-primary/20">
                            {isSubmitting ? "Processing..." : "Confirm My Reservation"} <Send className="ml-2 h-4 w-4" />
                          </Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                  
                  <p className="text-[9px] font-black uppercase tracking-widest text-center text-muted-foreground/40 leading-relaxed">
                    Verified Optometrist Professional Identity Education <br /> Secured by Focuslinks Academy
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-900 text-white border-none rounded-[2.5rem] overflow-hidden shadow-xl">
                <CardHeader className="p-10 space-y-6">
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-secondary" />
                    <h3 className="font-black uppercase tracking-widest text-xs">Community Identity</h3>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed font-medium italic">
                    "This masterclass isn't just about clinical data; it's about the <span className="text-secondary font-bold">Optometrist's professional soul</span>. It addresses the unique identity challenges we face in modern eye care."
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-black">DR</div>
                    <div>
                      <div className="text-xs font-black uppercase tracking-wider">Course Author</div>
                      <div className="text-[9px] text-slate-500 font-bold">Focuslinks Professional Board</div>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
