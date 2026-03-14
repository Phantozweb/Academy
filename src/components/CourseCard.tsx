'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Course } from '@/lib/courses';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Clock, ArrowRight, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CourseCard({ course }: { course: Course }) {
  const image = PlaceHolderImages.find(img => img.id === course.image);

  return (
    <Card className="group relative overflow-hidden transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(39,110,202,0.2)] border-primary/10 rounded-[2rem] bg-white w-full flex flex-col md:flex-row min-h-[280px]">
      {/* Visual Cover (Desktop Left / Mobile Top) */}
      <div className="relative aspect-video md:aspect-auto md:w-[40%] w-full overflow-hidden bg-black shadow-inner shrink-0">
        <Image
          src={image?.imageUrl || ''}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          data-ai-hint={image?.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Content Body (Desktop Right / Mobile Bottom) */}
      <div className="p-6 md:p-8 flex flex-col gap-6 flex-grow">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="outline" className="border-primary/20 text-primary font-bold uppercase tracking-[0.2em] text-[9px] px-3 py-1 rounded-full bg-primary/5">
              {course.category}
            </Badge>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">
              <Clock className="h-3.5 w-3.5 text-secondary" /> {course.duration}
            </div>
          </div>

          <h3 className="text-xl md:text-2xl font-black text-primary leading-[1.1] uppercase tracking-tighter group-hover:text-primary/90 transition-colors italic">
            {course.title}
          </h3>

          <p className="text-sm md:text-base text-muted-foreground font-medium leading-relaxed line-clamp-2 md:line-clamp-3">
            {course.shortDescription}
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-6 mt-auto border-t border-slate-50">
          <Link href={`/courses/${course.id}`} className="w-full">
            <Button className="w-full bg-primary hover:bg-primary/90 text-white h-12 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-[1.01]">
              Watch Masterclass <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <div className="flex items-center justify-center gap-2 text-[9px] font-black text-muted-foreground/30 uppercase tracking-widest">
            <Award className="h-3 w-3" /> Academy Verified Content
          </div>
        </div>
      </div>
      
      {/* Subtle branding accent */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 -mr-12 -mt-12 rounded-full blur-2xl pointer-events-none"></div>
    </Card>
  );
}
