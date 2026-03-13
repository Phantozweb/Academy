'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Course } from '@/lib/courses';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Clock, BarChart, ArrowRight, Calendar, Award, Target, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CourseCard({ course }: { course: Course }) {
  const image = PlaceHolderImages.find(img => img.id === course.image);

  return (
    <Card className="group relative overflow-hidden transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(39,110,202,0.2)] border-primary/10 rounded-[2.5rem] bg-white">
      <div className="flex flex-col lg:flex-row min-h-[380px]">
        {/* Cinematic Image Side */}
        <div className="relative w-full lg:w-[45%] h-64 lg:h-auto overflow-hidden">
          <Image
            src={image?.imageUrl || ''}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            data-ai-hint={image?.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-60"></div>
          
          <div className="absolute top-6 left-6 flex flex-col gap-2">
            {course.isNew && (
              <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[9px] px-4 py-1 border-none shadow-lg">
                NEW RELEASE
              </Badge>
            )}
            <Badge variant="outline" className="bg-white/10 backdrop-blur-md border-white/20 text-white font-bold uppercase tracking-[0.2em] text-[9px] px-4 py-1">
              {course.category}
            </Badge>
          </div>
        </div>

        {/* Premium Content Side */}
        <div className="flex-1 p-8 md:p-12 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">
              <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-secondary" /> {course.duration} Masterclass</span>
              <span className="flex items-center gap-2"><BarChart className="h-4 w-4 text-secondary" /> {course.level} Level</span>
              <span className="flex items-center gap-2"><Award className="h-4 w-4 text-secondary" /> Global Cert.</span>
            </div>

            <h3 className="text-3xl md:text-4xl font-black text-primary leading-[1.1] uppercase tracking-tighter group-hover:text-primary/90 transition-colors">
              {course.title}
            </h3>

            <p className="text-base md:text-lg text-muted-foreground font-medium leading-relaxed max-w-2xl">
              {course.shortDescription}
            </p>

            {/* Strategy Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <Target className="h-5 w-5 text-primary shrink-0" />
                <span className="text-[10px] font-bold text-primary uppercase tracking-tight">Clinical Authority Focus</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                <span className="text-[10px] font-bold text-primary uppercase tracking-tight">Verified Expert Content</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 mt-10 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center text-primary border border-primary/10">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground">Cohort Launch</p>
                <p className="text-xs font-black text-primary uppercase">March 28, 2026</p>
              </div>
            </div>

            <Link href={`/courses/${course.id}`} className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white h-14 px-10 rounded-2xl text-sm font-black uppercase tracking-widest shadow-xl transition-all hover:scale-105">
                Access Masterclass <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-32 h-full bg-secondary/5 skew-x-12 transform translate-x-16 pointer-events-none group-hover:bg-secondary/10 transition-colors"></div>
    </Card>
  );
}
