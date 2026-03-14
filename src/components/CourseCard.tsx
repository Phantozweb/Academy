'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Course } from '@/lib/courses';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Clock, ArrowRight, Calendar, Award, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CourseCard({ course }: { course: Course }) {
  const image = PlaceHolderImages.find(img => img.id === course.image);

  return (
    <Card className="group relative overflow-hidden transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(39,110,202,0.2)] border-primary/10 rounded-[2.5rem] bg-white w-full flex flex-col">
      {/* Top Section: Visual Cover (16:9) */}
      <div className="relative aspect-video w-full overflow-hidden bg-black shadow-inner">
        <Image
          src={image?.imageUrl || ''}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          data-ai-hint={image?.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {course.isNew && (
          <div className="absolute top-6 left-6 z-10">
            <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[10px] px-4 py-1.5 border-none shadow-xl rounded-full">
              NEW MODULE
            </Badge>
          </div>
        )}
      </div>

      {/* Bottom Section: Content Body */}
      <div className="p-8 md:p-12 flex flex-col gap-8 flex-grow">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-4">
            <Badge variant="outline" className="border-primary/20 text-primary font-bold uppercase tracking-[0.2em] text-[10px] px-4 py-1.5 rounded-full bg-primary/5">
              {course.category}
            </Badge>
            <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-muted-foreground/60">
              <Clock className="h-4 w-4 text-secondary" /> {course.duration}
            </div>
          </div>

          <h3 className="text-2xl md:text-4xl font-black text-primary leading-[1.1] uppercase tracking-tighter group-hover:text-primary/90 transition-colors italic">
            {course.title}
          </h3>

          <p className="text-sm md:text-lg text-muted-foreground font-medium leading-relaxed line-clamp-3">
            {course.shortDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 mt-auto border-t border-slate-50">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-primary/5 flex items-center justify-center text-primary border border-primary/10">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-black text-primary uppercase tracking-tight">Verified Expert Content</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-secondary/5 flex items-center justify-center text-secondary border border-secondary/10">
                <Award className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-black text-primary uppercase tracking-tight">Exclusive Access</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 justify-center">
            <Link href={`/courses/${course.id}`} className="w-full">
              <Button className="w-full bg-primary hover:bg-primary/90 text-white h-16 rounded-2xl text-sm font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]">
                Access Masterclass <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center justify-center gap-2 text-[10px] font-black text-muted-foreground/40 uppercase tracking-widest">
              <Calendar className="h-3.5 w-3.5" /> Next Intake: March 28
            </div>
          </div>
        </div>
      </div>
      
      {/* Subtle branding accent */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/10 -mr-12 -mt-12 rounded-full blur-2xl pointer-events-none group-hover:bg-secondary/20 transition-colors duration-500"></div>
    </Card>
  );
}
