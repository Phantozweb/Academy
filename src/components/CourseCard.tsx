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
    <Card className="group relative overflow-hidden transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(39,110,202,0.2)] border-primary/10 rounded-[2rem] bg-white w-full">
      <div className="flex flex-col md:flex-row min-h-fit md:min-h-[320px]">
        {/* Visual Section - Optimized for 16:9 */}
        <div className="w-full md:w-[40%] lg:w-[35%] flex flex-col p-4 md:p-8 gap-4 md:gap-6 border-b md:border-b-0 md:border-r border-slate-100 bg-slate-50/50">
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-inner">
            <Image
              src={image?.imageUrl || ''}
              alt={course.title}
              fill
              className="object-contain transition-transform duration-700 group-hover:scale-105"
              data-ai-hint={image?.imageHint}
            />
            {course.isNew && (
              <div className="absolute top-3 left-3 z-10">
                <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[9px] px-3 py-1 border-none shadow-md">
                  NEW
                </Badge>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 mt-auto">
            <Link href={`/courses/${course.id}`} className="w-full">
              <Button className="w-full bg-primary hover:bg-primary/90 text-white h-12 md:h-14 rounded-xl md:rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg transition-all hover:scale-[1.02]">
                Access Masterclass <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <div className="flex items-center justify-center gap-2 text-[10px] font-black text-muted-foreground uppercase tracking-widest">
              <Calendar className="h-3.5 w-3.5 text-secondary" /> March 28 Intake
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex-1 p-6 md:p-10 flex flex-col justify-between overflow-hidden">
          <div className="space-y-4 md:space-y-6">
            <div className="flex flex-wrap items-center gap-3 md:gap-4">
              <Badge variant="outline" className="border-primary/20 text-primary font-bold uppercase tracking-[0.2em] text-[10px] px-3 py-1">
                {course.category}
              </Badge>
              <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-muted-foreground/60">
                <Clock className="h-4 w-4 text-secondary" /> {course.duration}
              </div>
            </div>

            <h3 className="text-xl md:text-3xl lg:text-4xl font-black text-primary leading-tight uppercase tracking-tighter group-hover:text-primary/90 transition-colors">
              {course.title}
            </h3>

            <p className="text-sm md:text-lg text-muted-foreground font-medium leading-relaxed max-w-2xl line-clamp-3">
              {course.shortDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-6 mt-6 border-t border-slate-50">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center text-primary border border-primary/10">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-black text-primary uppercase tracking-tight">Verified Expert Content</span>
            </div>
            <div className="hidden sm:flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-secondary/5 flex items-center justify-center text-secondary border border-secondary/10">
                <Award className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-black text-primary uppercase tracking-tight">Exclusive Access</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative skew - only on desktop to avoid mobile overlap */}
      <div className="hidden md:block absolute top-0 right-0 w-32 h-full bg-secondary/5 skew-x-12 transform translate-x-16 pointer-events-none group-hover:bg-secondary/10 transition-colors"></div>
    </Card>
  );
}
