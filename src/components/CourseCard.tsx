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
    <Card className="group relative overflow-hidden transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(39,110,202,0.2)] border-primary/10 rounded-[2.5rem] bg-white w-full flex flex-col lg:flex-row">
      {/* Visual Cover - Banner Style */}
      <div className="relative aspect-[21/9] lg:aspect-video lg:w-1/3 w-full overflow-hidden bg-black shadow-inner">
        <Image
          src={image?.imageUrl || ''}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          data-ai-hint={image?.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
        
        {/* Floating Category Badge over image */}
        <div className="absolute bottom-6 left-8">
          <Badge className="bg-secondary text-secondary-foreground font-black uppercase tracking-[0.2em] text-[10px] px-4 py-1.5 rounded-full shadow-lg border-2 border-white/20">
            {course.category}
          </Badge>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-8 md:p-12 flex flex-col justify-center flex-1 gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-secondary" /> {course.duration}
            </div>
            <div className="h-1 w-1 bg-muted-foreground/20 rounded-full" />
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-secondary" /> {course.level} Level
            </div>
          </div>

          <h3 className="text-2xl md:text-3xl font-black text-primary leading-[1.1] uppercase tracking-tighter group-hover:text-primary/90 transition-colors italic">
            {course.title}
          </h3>

          <p className="text-base text-muted-foreground font-medium leading-relaxed max-w-4xl">
            {course.shortDescription}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6 pt-6 mt-2 border-t border-slate-50">
          <Link href={`/courses/${course.id}`} className="w-full sm:w-auto min-w-[200px]">
            <Button className="w-full bg-primary hover:bg-primary/90 text-white h-12 px-8 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]">
              Watch Masterclass <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <p className="text-[10px] font-black text-muted-foreground/30 uppercase tracking-[0.3em] italic">
            Focuslinks Academy Verified
          </p>
        </div>
      </div>
      
      {/* Branding Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 -mr-16 -mt-16 rounded-full blur-3xl pointer-events-none"></div>
    </Card>
  );
}
