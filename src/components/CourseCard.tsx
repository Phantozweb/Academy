'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Course } from '@/lib/courses';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Clock, BarChart, ArrowRight, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CourseCard({ course }: { course: Course }) {
  const image = PlaceHolderImages.find(img => img.id === course.image);

  return (
    <Card className="group h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-primary/10">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={image?.imageUrl || ''}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          data-ai-hint={image?.imageHint}
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className="bg-primary/90 hover:bg-primary uppercase tracking-tighter text-[10px]">{course.category}</Badge>
        </div>
      </div>

      <CardHeader className="p-5 pb-2">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {course.duration}</span>
          <span className="flex items-center gap-1"><BarChart className="h-3.5 w-3.5" /> {course.level}</span>
        </div>
        <h3 className="font-headline font-bold text-lg text-primary leading-snug group-hover:text-primary/90 transition-colors">
          {course.title}
        </h3>
      </CardHeader>

      <CardContent className="p-5 pt-0 flex-grow">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {course.shortDescription}
        </p>
      </CardContent>

      <CardFooter className="p-5 pt-0 border-t mt-4 border-primary/5 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-tight">
          <Calendar className="h-4 w-4" />
          <span>Sunday March 2026</span>
        </div>
        <Link href={`/courses/${course.id}`}>
          <Button variant="link" size="sm" className="text-primary hover:text-secondary p-0 h-auto group/btn font-bold transition-colors">
            View Details <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
