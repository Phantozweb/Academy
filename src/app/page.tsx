import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CourseDirectory } from '@/components/CourseDirectory';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star, Users, Award, ShieldCheck, GraduationCap } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center overflow-hidden">
        <Image
          src={heroImg?.imageUrl || ''}
          alt="Focuslinks Academy Hero"
          fill
          className="object-cover brightness-[0.25]"
          priority
          data-ai-hint={heroImg?.imageHint}
        />
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-white">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm px-4 py-2 rounded-full border border-secondary/30 text-white">
              <GraduationCap className="h-4 w-4 text-secondary" />
              <span className="text-sm font-semibold">Elevating Clinical Standards</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight">
              Advancing Eye Care <br />
              <span className="text-secondary">Through Excellence</span>
            </h1>
            <p className="text-xl text-blue-50/80 leading-relaxed max-w-2xl">
              Focuslinks Academy is the premier clinical learning environment for eye care professionals, offering specialized certification paths and evidence-based clinical modules.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/courses">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 px-8 rounded-full text-lg w-full sm:w-auto">
                  Explore Courses <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-md h-14 px-8 rounded-full text-lg">
                Certification Paths
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-b relative z-20 -mt-10 mx-4 md:mx-8 rounded-2xl shadow-xl border border-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center space-y-2">
              <Users className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold text-primary">15k+</div>
              <div className="text-sm text-muted-foreground font-medium">Global Students</div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <Award className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold text-primary">120+</div>
              <div className="text-sm text-muted-foreground font-medium">Expert Instructors</div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <ShieldCheck className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold text-primary">High</div>
              <div className="text-sm text-muted-foreground font-medium">Clinical Standards</div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <Star className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold text-primary">4.9/5</div>
              <div className="text-sm text-muted-foreground font-medium">Learning Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24 px-4 md:px-8 bg-background">
        <div className="container mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-4xl font-headline font-bold text-primary">Academy Course Catalog</h2>
              <p className="text-muted-foreground text-lg">
                Specialized education for every role in the modern eye clinic, from technical staff to senior surgeons.
              </p>
            </div>
            <Link href="/courses">
              <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary/5">
                View All Courses
              </Button>
            </Link>
          </div>

          <CourseDirectory />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-24 px-4 md:px-8 overflow-hidden relative">
        <div className="absolute -right-20 -bottom-20 bg-secondary/10 h-80 w-80 rounded-full blur-3xl"></div>
        <div className="absolute -left-20 -top-20 bg-secondary/10 h-80 w-80 rounded-full blur-3xl"></div>
        <div className="container mx-auto text-center space-y-8 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold">Invest in your professional growth</h2>
          <p className="text-blue-100/80 max-w-2xl mx-auto text-lg leading-relaxed">
            Join Focuslinks Academy today and get unlimited access to our entire library of clinical training and business development modules.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 h-14 px-10 rounded-full text-lg shadow-xl shadow-secondary/20 transition-all hover:scale-105 font-bold">
              Enroll in the Academy
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
