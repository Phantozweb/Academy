'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Course } from '@/lib/courses';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Clock, BarChart, ArrowRight, Calendar, Award, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CourseCard({ course }: { course: Course }) {
  const image = PlaceHolderImages.find(img => img.id === course.image);

  return (
    <Card className="group relative overflow-hidden transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(39,110,202,0.2)] border-primary/10 rounded-[2rem] bg-white w-full">
      <div className="flex flex-row min-h-[200px] md:min-h-[320px]">
        {/* Left Side: Larger Image + Primary Action */}
        <div className="w-[45%] sm:w-[40%] lg:w-[35%] flex flex-col p-3 md:p-8 gap-3 md:gap-6 border-r border-slate-100 bg-slate-50/50">
          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-black shadow-inner">
            <Image
              src={image?.imageUrl || ''}
              alt={course.title}
              fill
              className="object-contain transition-transform duration-700 group-hover:scale-105"
              data-ai-hint={image?.imageHint}
            />
            {course.isNew && (
              <div className="absolute top-2 left-2 z-10">
                <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[7px] md:text-[9px] px-2 py-0.5 border-none shadow-md">
                  NEW
                </Badge>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2 mt-auto">
            <Link href={`/courses/${course.id}`} className="w-full">
              <Button className="w-full bg-primary hover:bg-primary/90 text-white h-10 md:h-14 rounded-lg md:rounded-2xl text-[8px] md:text-sm font-black uppercase tracking-widest shadow-lg transition-all hover:scale-[1.02]">
                Access <span className="hidden sm:inline ml-1">Masterclass</span> <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </Link>
            <div className="flex items-center justify-center gap-1 text-[7px] md:text-[10px] font-black text-muted-foreground uppercase tracking-widest">
              <Calendar className="h-3 w-3 text-secondary" /> March 28
            </div>
          </div>
        </div>

        {/* Right Side: Title and Strategic Info */}
        <div className="flex-1 p-4 md:p-10 flex flex-col justify-between overflow-hidden">
          <div className="space-y-3 md:space-y-6">
            <div className="flex flex-wrap items-center gap-2 md:gap-4">
              <Badge variant="outline" className="border-primary/20 text-primary font-bold uppercase tracking-[0.2em] text-[7px] md:text-[10px] px-2 py-0.5">
                {course.category}
              </Badge>
              <div className="flex items-center gap-1.5 text-[7px] md:text-[11px] font-black uppercase tracking-widest text-muted-foreground/60">
                <Clock className="h-2.5 w-2.5 md:h-4 md:w-4 text-secondary" /> {course.duration}
              </div>
            </div>

            {/* Title with increased visibility */}
            <h3 className="text-sm md:text-3xl lg:text-4xl font-black text-primary leading-tight uppercase tracking-tighter group-hover:text-primary/90 transition-colors">
              {course.title}
            </h3>

            <p className="hidden sm:block text-sm md:text-lg text-muted-foreground font-medium leading-relaxed max-w-2xl line-clamp-3">
              {course.shortDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4 mt-4 border-t border-slate-50">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 md:h-10 md:w-10 rounded-full bg-primary/5 flex items-center justify-center text-primary border border-primary/10">
                <ShieldCheck className="h-3.5 w-3.5 md:h-5 md:w-5" />
              </div>
              <span className="text-[7px] md:text-[10px] font-black text-primary uppercase tracking-tight">Verified Expert Content</span>
            </div>
            <div className="hidden lg:flex items-center gap-2">
              <div className="h-10 w-10 rounded-full bg-secondary/5 flex items-center justify-center text-secondary border border-secondary/10">
                <Award className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-black text-primary uppercase tracking-tight">Global Certification</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-32 h-full bg-secondary/5 skew-x-12 transform translate-x-16 pointer-events-none group-hover:bg-secondary/10 transition-colors"></div>
    </Card>
  );
}
