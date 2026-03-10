'use client';

import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { use } from 'react';
import { courses } from '@/lib/courses';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AbstractGenerator } from '@/components/AbstractGenerator';
import { SlidePlayer } from '@/components/SlidePlayer';
import { CountdownTimer } from '@/components/CountdownTimer';
import { 
  Clock, 
  BarChart, 
  ChevronRight, 
  CheckCircle2, 
  FileText,
  Users,
  Award,
  Calendar,
  Sparkles,
  ShieldCheck,
  Lock,
  Unlock,
  Target,
  BookOpen
} from 'lucide-react';

export default function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const course = courses.find(c => c.id === id);

  if (!course) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-8 py-10 space-y-12">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/courses" className="hover:text-primary transition-colors">Course Portal</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-primary font-medium">{course.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Main Content */}
        <div className="lg:col-span-2 space-y-10">
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-primary text-white hover:bg-primary/90">
                MASTERCLASS
              </Badge>
              <Badge variant="outline" className="border-secondary text-secondary font-bold uppercase tracking-widest text-[10px]">
                Professional Visibility Series
              </Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary leading-tight">
              {course.title}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl font-medium">
              A specialized career-development module designed exclusively for the modern optometrist community.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm border-b pb-8">
              <div className="flex items-center gap-6 py-1">
                <span className="flex items-center gap-1.5 font-bold text-primary"><Clock className="h-4 w-4 text-secondary" /> {course.duration} Masterclass</span>
                <span className="flex items-center gap-1.5 font-bold text-primary"><BarChart className="h-4 w-4 text-secondary" /> {course.level} Content</span>
                <span className="flex items-center gap-1.5 font-bold text-primary"><Award className="h-4 w-4 text-secondary" /> Professional Certification</span>
              </div>
            </div>
          </div>

          {/* Module 1 Presentation Player - Full Width within grid */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-primary flex items-center gap-3 uppercase tracking-tight">
                  <Sparkles className="h-6 w-6 text-secondary animate-pulse" /> Interactive Mastery Player
                </h2>
                <p className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.3em]">Module 1: The Identity Crisis Behind the Phoropter</p>
              </div>
              <Badge variant="outline" className="text-[11px] font-black border-secondary text-secondary px-4 py-1.5 uppercase rounded-full">Primary Learning Content</Badge>
            </div>
            <div className="w-full">
              <SlidePlayer />
            </div>
          </section>

          <div className="space-y-12">
            {/* Value Proposition Section */}
            <section className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-2xl border border-primary/5 shadow-sm space-y-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                    <Target className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-primary">Strategic Career Growth</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Transform your role from a clinical technician to a recognized authority in eye care. This course teaches you the "invisible skills" that define a successful career.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-primary/5 shadow-sm space-y-4">
                  <div className="h-12 w-12 rounded-xl bg-secondary/5 flex items-center justify-center text-secondary">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-primary">Evidence-Based Learning</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Built on real-world clinical scenarios and professional visibility research, this module provides actionable strategies that you can implement immediately.
                  </p>
                </div>
              </div>
            </section>

            {/* Strategic Outcomes */}
            <section className="space-y-4 bg-primary/5 p-8 rounded-3xl border border-primary/10">
              <h2 className="text-2xl font-bold text-primary">What You Will Gain</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {course.objectives.map((obj, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm text-primary/80 font-bold">{obj}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Curriculum with Detailed Module Breakdown */}
            <section className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold text-primary">Masterclass Curriculum</h2>
                  <p className="text-sm text-muted-foreground">Complete all 4 modules (60 minutes) and clear the 5-minute transition breaks to unlock certification.</p>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-black text-secondary uppercase tracking-[0.2em] bg-secondary/5 px-4 py-2 rounded-full border border-secondary/10">
                   <Award className="h-3.5 w-3.5" /> Certification Requirement
                </div>
              </div>
              
              <div className="space-y-6">
                {course.curriculum.map((item, i) => (
                  <div key={i} className={`flex flex-col p-8 rounded-3xl border transition-all ${item.isLocked ? 'bg-muted/30 border-dashed border-muted-foreground/20' : 'bg-white border-primary/10 shadow-md hover:border-primary/30'}`}>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex items-start gap-5">
                        <div className={`h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${item.isLocked ? 'bg-muted text-muted-foreground' : 'bg-primary/5 text-primary'}`}>
                          {item.isLocked ? <Lock className="h-6 w-6" /> : <Unlock className="h-6 w-6" />}
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${item.isLocked ? 'text-muted-foreground' : 'text-secondary'}`}>Module {i + 1}</span>
                            {item.isLocked && <Badge variant="secondary" className="text-[8px] h-4 font-black">LOCKED</Badge>}
                            {!item.isLocked && <Badge className="bg-emerald-500 text-white text-[8px] h-4 font-black">ACTIVE</Badge>}
                          </div>
                          <h3 className={`font-bold text-xl ${item.isLocked ? 'text-muted-foreground' : 'text-primary'}`}>{item.title}</h3>
                          <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 self-end md:self-center">
                        <span className="text-xs text-muted-foreground flex items-center gap-1.5 font-bold uppercase tracking-tighter">
                          <Clock className="h-3.5 w-3.5 text-secondary" /> {item.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Right Column: Enrollment Sidebar */}
        <div className="space-y-6">
          <div className="sticky top-24 space-y-6">
            <Card className="shadow-2xl border-primary/10 overflow-hidden rounded-[2.5rem]">
              <CardHeader className="bg-primary text-white p-10 text-center space-y-4 relative">
                <div className="absolute top-4 right-4 text-white/20">
                   <ShieldCheck className="h-12 w-12" />
                </div>
                <div className="text-[10px] font-bold text-blue-200 uppercase tracking-[0.3em]">Official Enrollment</div>
                <div className="space-y-1">
                  <div className="text-5xl font-black">$49.00</div>
                  <p className="text-blue-100/60 text-[10px] font-bold uppercase tracking-widest">Single Payment | Lifetime Access</p>
                </div>
                <div className="pt-6 border-t border-white/10">
                  <p className="text-[10px] uppercase font-bold text-secondary mb-3 tracking-[0.2em]">Cohort Launching In</p>
                  <CountdownTimer />
                </div>
              </CardHeader>
              <CardContent className="p-10 space-y-8 bg-white">
                <div className="space-y-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-3 font-bold"><Award className="h-4 w-4 text-secondary" /> Certification</span>
                    <span className="font-black text-primary uppercase text-xs">Professional</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-3 font-bold"><Calendar className="h-4 w-4 text-secondary" /> Access Period</span>
                    <span className="font-black text-primary uppercase text-xs">Unlimited</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-3 font-bold"><FileText className="h-4 w-4 text-secondary" /> Resource Kit</span>
                    <span className="font-black text-primary uppercase text-xs">Included</span>
                  </div>
                </div>
                <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 h-16 rounded-2xl text-lg shadow-xl shadow-secondary/20 font-black transition-transform hover:scale-[1.02] active:scale-95 uppercase tracking-widest">
                  Enroll In Academy
                </Button>
                <div className="flex items-center justify-center gap-2 text-muted-foreground/60 pt-2">
                   <ShieldCheck className="h-4 w-4" />
                   <p className="text-[9px] font-black uppercase tracking-widest text-center">Verified Optometrist Education</p>
                </div>
              </CardContent>
            </Card>

            <AbstractGenerator course={course} />
            
            <Card className="bg-slate-900 text-white border-none rounded-[2rem] overflow-hidden">
               <CardHeader className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                     <Users className="h-5 w-5 text-secondary" />
                     <h3 className="font-bold uppercase tracking-widest text-xs">Target Audience</h3>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed font-medium">
                    This masterclass is designed exclusively for the <span className="text-secondary font-bold">Optometrist community</span>. From students to veteran clinicians, this program addresses the unique professional identity challenges in modern eye care.
                  </p>
               </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
