
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { use, useEffect, useState } from 'react';
import { courses, Course } from '@/lib/courses';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AbstractGenerator } from '@/components/AbstractGenerator';
import { 
  Clock, 
  BarChart, 
  ChevronRight, 
  CheckCircle2, 
  PlayCircle,
  FileText,
  MessageCircle,
  Users,
  Award
} from 'lucide-react';

export default function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const course = courses.find(c => c.id === id);

  if (!course) {
    notFound();
  }

  const courseImg = PlaceHolderImages.find(img => img.id === course.image);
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
            <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary/90 mb-2">
              {course.category}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary leading-tight">
              {course.title}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {course.shortDescription}
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm">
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
                  <div className="text-muted-foreground text-xs">{course.instructor.role}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 border-l pl-6 py-1">
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-secondary" /> {course.duration}</span>
                <span className="flex items-center gap-1.5"><BarChart className="h-4 w-4 text-secondary" /> {course.level}</span>
              </div>
            </div>
          </div>

          <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={courseImg?.imageUrl || ''}
              alt={course.title}
              fill
              className="object-cover"
              data-ai-hint={courseImg?.imageHint}
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <Button size="icon" className="h-20 w-20 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 transition-all">
                <PlayCircle className="h-12 w-12 text-white" />
              </Button>
            </div>
          </div>

          <div className="space-y-8">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">About the Course</h2>
              <div className="prose prose-blue max-w-none text-muted-foreground">
                <p className="leading-relaxed">{course.longDescription}</p>
              </div>
            </section>

            <section className="space-y-4 bg-primary/5 p-8 rounded-2xl border border-primary/10">
              <h2 className="text-2xl font-bold text-primary">What You&apos;ll Learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.objectives.map((obj, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{obj}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">Course Curriculum</h2>
              <div className="space-y-3">
                {course.curriculum.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white rounded-xl border border-primary/5 hover:border-primary/20 transition-colors shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="bg-muted h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold text-muted-foreground">
                        {String(i + 1).padStart(2, '0')}
                      </div>
                      <span className="font-medium text-primary">{item.title}</span>
                    </div>
                    <span className="text-xs text-muted-foreground flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded">
                      <Clock className="h-3 w-3" /> {item.duration}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-primary">Your Instructor</h2>
              <div className="flex flex-col md:flex-row gap-6 p-8 bg-white rounded-2xl border shadow-sm items-center md:items-start">
                <div className="relative h-32 w-32 rounded-2xl overflow-hidden shrink-0">
                  <Image
                    src={instructorImg?.imageUrl || ''}
                    alt={course.instructor.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-3 text-center md:text-left">
                  <h3 className="text-xl font-bold text-primary">{course.instructor.name}</h3>
                  <p className="text-secondary font-medium text-sm">{course.instructor.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{course.instructor.bio}</p>
                  <div className="flex gap-4 justify-center md:justify-start pt-2">
                    <Button variant="outline" size="sm" className="h-8 text-xs">View Profile</Button>
                    <Button variant="ghost" size="sm" className="h-8 text-xs text-primary">Contact</Button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Right Column: Enrollment Sidebar */}
        <div className="space-y-6">
          <div className="sticky top-24 space-y-6">
            <Card className="shadow-xl border-primary/10 overflow-hidden">
              <CardHeader className="bg-primary text-white p-6">
                <div className="text-sm font-medium text-blue-200">Course Price</div>
                <div className="text-4xl font-bold">$199.00</div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-2"><Award className="h-4 w-4" /> Certificate of Completion</span>
                    <span className="font-medium text-green-600">Included</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-2"><Users className="h-4 w-4" /> Peer Community Access</span>
                    <span className="font-medium">24/7</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-2"><FileText className="h-4 w-4" /> Practice Materials</span>
                    <span className="font-medium">15 PDFs</span>
                  </div>
                </div>
                <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 h-14 rounded-full text-lg shadow-lg shadow-secondary/20 font-bold transition-transform hover:scale-105 active:scale-95">
                  Enroll in Course
                </Button>
                <div className="text-center">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">100% Secure Checkout</p>
                </div>
              </CardContent>
            </Card>

            <AbstractGenerator course={course} />

            <Card className="border-primary/5 shadow-sm">
              <CardHeader className="p-5 pb-0">
                <CardTitle className="text-sm font-bold text-primary flex items-center gap-2 uppercase tracking-wide">
                  <MessageCircle className="h-4 w-4 text-secondary" /> Need Assistance?
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-3">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Have questions about the curriculum or group licensing for your clinic? Our advisors are here to help.
                </p>
                <Button variant="link" className="p-0 h-auto text-primary text-xs font-bold underline-offset-4">
                  Chat with an advisor
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
