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
  MessageCircle,
  Users,
  Award,
  Calendar,
  Sparkles,
  ShieldCheck,
  Lock,
  Unlock
} from 'lucide-react';

export default function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const course = courses.find(c => c.id === id);

  if (!course) {
    notFound();
  }

  const instructorImg = PlaceHolderImages.find(img => img.id === course.instructor.image);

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
              <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                {course.category}
              </Badge>
              <Badge variant="outline" className="border-primary text-primary font-bold">
                Cohort 1 Debut
              </Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary leading-tight">
              {course.title}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
              {course.shortDescription}
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm border-b pb-8">
              <div className="flex items-center gap-2">
                <div className="relative h-10 w-10 rounded-full overflow-hidden border-2 border-primary/10">
                  <Image
                    src={instructorImg?.imageUrl || ''}
                    alt={course.instructor.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-primary">{course.instructor.name}</div>
                  <div className="text-muted-foreground text-xs uppercase tracking-tighter">Course Author</div>
                </div>
              </div>
              <div className="flex items-center gap-4 border-l pl-6 py-1">
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-secondary" /> {course.duration}</span>
                <span className="flex items-center gap-1.5"><BarChart className="h-4 w-4 text-secondary" /> {course.level}</span>
              </div>
            </div>
          </div>

          {/* Module 1 Presentation Player */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-primary flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-secondary" /> Active Learning Module
                </h2>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em]">Module 1: The Identity Crisis Behind the Phoropter</p>
              </div>
              <Badge variant="outline" className="text-[10px] font-bold border-secondary text-secondary">PREVIEW MODE</Badge>
            </div>
            <SlidePlayer />
          </section>

          <div className="space-y-12">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">Strategic Overview</h2>
              <div className="prose prose-blue max-w-none text-muted-foreground">
                <p className="leading-relaxed text-lg">{course.longDescription}</p>
              </div>
            </section>

            <section className="space-y-4 bg-primary/5 p-8 rounded-2xl border border-primary/10">
              <h2 className="text-2xl font-bold text-primary">Core Clinical Outcomes</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.objectives.map((obj, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground font-medium">{obj}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold text-primary">Academy Curriculum</h2>
                  <p className="text-sm text-muted-foreground">Complete all modules to unlock your certification of excellence.</p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-widest bg-secondary/5 px-3 py-1.5 rounded-full border border-secondary/10">
                   <Award className="h-3.5 w-3.5" /> {course.curriculum.length} Modules Required
                </div>
              </div>
              
              <div className="space-y-4">
                {course.curriculum.map((item, i) => (
                  <div key={i} className={`flex flex-col md:flex-row md:items-center justify-between p-6 rounded-2xl border transition-all ${item.isLocked ? 'bg-muted/30 border-dashed border-muted-foreground/20' : 'bg-white border-primary/10 shadow-sm hover:border-primary/30'}`}>
                    <div className="flex items-start gap-5">
                      <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 shadow-inner ${item.isLocked ? 'bg-muted text-muted-foreground' : 'bg-primary/5 text-primary'}`}>
                        {item.isLocked ? <Lock className="h-5 w-5" /> : <Unlock className="h-5 w-5" />}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${item.isLocked ? 'text-muted-foreground' : 'text-secondary'}`}>Module {i + 1}</span>
                          {item.isLocked && <Badge variant="secondary" className="text-[8px] h-4">LOCKED</Badge>}
                          {!item.isLocked && <Badge className="bg-emerald-500 text-white text-[8px] h-4">OPEN FOR PREVIEW</Badge>}
                        </div>
                        <h3 className={`font-bold text-lg ${item.isLocked ? 'text-muted-foreground' : 'text-primary'}`}>{item.title}</h3>
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0 flex items-center gap-4">
                      <span className="text-xs text-muted-foreground flex items-center gap-1.5 font-medium">
                        <Clock className="h-3.5 w-3.5" /> {item.duration}
                      </span>
                      {!item.isLocked && (
                        <Button size="sm" className="bg-primary text-white font-bold text-xs h-9 rounded-xl">
                          Continue Learning
                        </Button>
                      )}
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
            <Card className="shadow-2xl border-primary/10 overflow-hidden rounded-3xl">
              <CardHeader className="bg-primary text-white p-8 text-center space-y-4">
                <div className="text-[10px] font-bold text-blue-200 uppercase tracking-[0.2em]">Enrolling Now</div>
                <div className="space-y-1">
                  <div className="text-4xl font-black">$199.00</div>
                  <p className="text-blue-100/60 text-xs">Full Module Lifetime Access</p>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-[10px] uppercase font-bold text-secondary mb-3">Course Commences In</p>
                  <CountdownTimer />
                </div>
              </CardHeader>
              <CardContent className="p-8 space-y-8 bg-white">
                <div className="space-y-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-3"><Award className="h-4 w-4 text-secondary" /> Certification</span>
                    <span className="font-bold text-primary">Included</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-3"><Calendar className="h-4 w-4 text-secondary" /> Starts On</span>
                    <span className="font-bold text-primary">Sunday, March 2026</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-3"><FileText className="h-4 w-4 text-secondary" /> Practice PDFs</span>
                    <span className="font-bold text-primary">15 Files</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-3"><Users className="h-4 w-4 text-secondary" /> Cohort Size</span>
                    <span className="font-bold text-primary">Limited</span>
                  </div>
                </div>
                <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 h-16 rounded-2xl text-lg shadow-xl shadow-secondary/20 font-black transition-transform hover:scale-105 active:scale-95 uppercase tracking-wider">
                  Reserve Your Spot
                </Button>
                <div className="flex items-center justify-center gap-2 text-muted-foreground/60">
                   <ShieldCheck className="h-4 w-4" />
                   <p className="text-[10px] font-bold uppercase tracking-widest">Secure Enrollment Platform</p>
                </div>
              </CardContent>
            </Card>

            <AbstractGenerator course={course} />

            <Card className="border-primary/5 shadow-sm bg-primary/5">
              <CardHeader className="p-6 pb-0">
                <CardTitle className="text-xs font-black text-primary flex items-center gap-2 uppercase tracking-widest">
                  <MessageCircle className="h-4 w-4 text-secondary" /> Strategic Support
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                  Have questions about the Beyond the Phoropter curriculum or group licensing?
                </p>
                <Button variant="link" className="p-0 h-auto text-primary text-xs font-bold underline-offset-4 decoration-2">
                  Speak with an advisor
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
