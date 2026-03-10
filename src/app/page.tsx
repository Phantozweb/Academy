import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CourseDirectory } from '@/components/CourseDirectory';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Star, Users, Award, ShieldCheck, GraduationCap, Sparkles, Target, Eye, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center overflow-hidden">
        <Image
          src={heroImg?.imageUrl || ''}
          alt="Focuslinks Academy - Professional Optometry Education"
          fill
          className="object-cover brightness-[0.25]"
          priority
          data-ai-hint="medical education"
        />
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-white">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm px-4 py-2 rounded-full border border-secondary/30 text-white">
              <Sparkles className="h-4 w-4 text-secondary animate-pulse" />
              <span className="text-sm font-semibold uppercase tracking-wider">Exciting News: Focuslinks Academy is Officially Launched</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight">
              Elevating the Career of <br />
              <span className="text-secondary text-4xl md:text-6xl">Modern Optometrists</span>
            </h1>
            <p className="text-xl text-blue-50/80 leading-relaxed max-w-2xl">
              We provide professional courses designed to develop your career and enhance your learning. Focuslinks Academy is now open exclusively for the optometry community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/courses">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 px-8 rounded-full text-lg w-full sm:w-auto">
                  Explore Debut Courses <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#vision">
                <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-md h-14 px-8 rounded-full text-lg">
                  View Our Vision
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Advertisement Banner */}
      <section className="relative z-20 -mt-16 mx-4 md:mx-12">
        <div className="bg-gradient-to-r from-primary to-blue-800 rounded-3xl shadow-2xl overflow-hidden border border-white/10">
          <div className="flex flex-col lg:flex-row items-center justify-between p-8 md:p-12 gap-8">
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-3">
                <Badge className="bg-secondary text-secondary-foreground font-bold uppercase tracking-widest px-4 py-1.5">
                  Now Enrolling
                </Badge>
                <div className="h-px w-12 bg-white/20"></div>
                <span className="text-blue-100 text-sm font-medium">New Release: Q1 2026</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                Master Advanced Glaucoma Management in Our Debut Cohort
              </h2>
              <p className="text-blue-100/80 text-lg max-w-xl">
                Be the first to join our evidence-based module specifically curated for clinical excellence in modern optometry.
              </p>
              <div className="flex flex-wrap gap-6 pt-2">
                <div className="flex items-center gap-2 text-white">
                  <Award className="h-5 w-5 text-secondary" />
                  <span className="text-sm font-semibold">Professional Certification</span>
                </div>
                <div className="flex items-center gap-2 text-white">
                  <TrendingUp className="h-5 w-5 text-secondary" />
                  <span className="text-sm font-semibold">Career Development focus</span>
                </div>
              </div>
            </div>
            
            <div className="flex-shrink-0 w-full lg:w-auto">
              <Link href="/courses/course-1">
                <Button size="lg" className="w-full lg:w-auto bg-white text-primary hover:bg-blue-50 h-16 px-10 rounded-2xl text-xl font-bold shadow-lg transition-transform hover:scale-105 active:scale-95">
                  Secure Your Spot <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Decorative Pattern Overlay */}
          <div className="absolute top-0 right-0 w-64 h-full bg-white/5 skew-x-12 transform translate-x-32 pointer-events-none"></div>
        </div>
      </section>

      {/* Featured Launch Course */}
      <section className="py-24 px-4 md:px-8 bg-background">
        <div className="container mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-4xl font-headline font-bold text-primary uppercase tracking-tight">Active Learning Modules</h2>
              <p className="text-muted-foreground text-lg">
                We are excited to share our first specialized module for optometrists. High-impact learning for the modern clinic.
              </p>
            </div>
          </div>

          <CourseDirectory />
        </div>
      </section>

      {/* Our Vision Section - High Impact Aesthetic */}
      <section id="vision" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] rounded-[40px] overflow-hidden shadow-2xl group">
              <Image 
                src="https://picsum.photos/seed/optometry-vision/800/1000" 
                alt="Focuslinks Academy Vision"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                data-ai-hint="optometry clinical"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-1 w-8 bg-secondary"></div>
                  <span className="text-sm font-bold uppercase tracking-widest">A New Chapter</span>
                </div>
                <h3 className="text-2xl font-bold">Launched for Your Growth</h3>
              </div>
            </div>
            <div className="space-y-10">
              <div className="space-y-4">
                <Badge className="bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20 px-4 py-1">
                  Our Vision
                </Badge>
                <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary leading-tight">
                  Learning that <span className="text-secondary italic">Develops Your Career</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We are incredibly excited to announce that Focuslinks Academy has officially launched! Our vision is to provide a specialized learning environment that focuses exclusively on the needs of modern optometrists, bridging the gap between education and a thriving clinical career.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <div className="h-12 w-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                    <Target className="h-6 w-6" />
                  </div>
                  <h4 className="font-bold text-lg">Targeted Growth</h4>
                  <p className="text-sm text-muted-foreground">Specifically curated for optometrists to enhance their clinical diagnostics and patient management skills.</p>
                </div>
                <div className="space-y-3">
                  <div className="h-12 w-12 rounded-2xl bg-secondary/5 flex items-center justify-center text-secondary">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <h4 className="font-bold text-lg">Career Advancement</h4>
                  <p className="text-sm text-muted-foreground">Transforming learning into career milestones with evidence-based certifications and practical clinical insights.</p>
                </div>
              </div>

              <div className="pt-6 border-t border-muted/30">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-full border-2 border-primary/20 flex items-center justify-center bg-primary/5">
                    <GraduationCap className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary uppercase tracking-tighter">Launched & Live</p>
                    <p className="text-xs text-muted-foreground font-medium">Join the Founding Cohort of Optometrists Today</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-24 px-4 md:px-8 overflow-hidden relative">
        <div className="absolute -right-20 -bottom-20 bg-secondary/10 h-80 w-80 rounded-full blur-3xl"></div>
        <div className="absolute -left-20 -top-20 bg-secondary/10 h-80 w-80 rounded-full blur-3xl"></div>
        <div className="container mx-auto text-center space-y-8 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold">Invest in your career development</h2>
          <p className="text-blue-100/80 max-w-2xl mx-auto text-lg leading-relaxed">
            Academy is now open for optometrists ready to elevate their standards. Enroll in our launch module and lead the way in clinical excellence.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/courses">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 h-14 px-10 rounded-full text-lg shadow-xl shadow-secondary/20 transition-all hover:scale-105 font-bold">
                Enroll in the Academy
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
