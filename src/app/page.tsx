import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CourseDirectory } from '@/components/CourseDirectory';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Star, Users, Award, ShieldCheck, GraduationCap, Sparkles, Target, Eye } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center overflow-hidden">
        <Image
          src={heroImg?.imageUrl || ''}
          alt="Focuslinks Academy - Professional Eye Care Education"
          fill
          className="object-cover brightness-[0.25]"
          priority
          data-ai-hint="medical education"
        />
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-white">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm px-4 py-2 rounded-full border border-secondary/30 text-white">
              <Sparkles className="h-4 w-4 text-secondary animate-pulse" />
              <span className="text-sm font-semibold uppercase tracking-wider">Now Launched: Premier Education Platform</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight">
              Advancing Eye Care <br />
              <span className="text-secondary">Through Excellence</span>
            </h1>
            <p className="text-xl text-blue-50/80 leading-relaxed max-w-2xl">
              Focuslinks Academy is the premier clinical learning environment for eye care professionals, offering specialized certification paths and evidence-based modules for clinical growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/courses">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 px-8 rounded-full text-lg w-full sm:w-auto">
                  Explore Launch Courses <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-md h-14 px-8 rounded-full text-lg">
                Academy Vision
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Stats Section */}
      <section className="bg-white py-12 border-b relative z-20 -mt-10 mx-4 md:mx-8 rounded-2xl shadow-xl border border-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center space-y-2">
              <Users className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold text-primary">New</div>
              <div className="text-sm text-muted-foreground font-medium">Learning Platform</div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <Award className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold text-primary">Expert</div>
              <div className="text-sm text-muted-foreground font-medium">Lead Instructors</div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <ShieldCheck className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold text-primary">High</div>
              <div className="text-sm text-muted-foreground font-medium">Clinical Standards</div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <Star className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold text-primary">Cohort 1</div>
              <div className="text-sm text-muted-foreground font-medium">Enrollment Open</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Launch Course */}
      <section className="py-24 px-4 md:px-8 bg-background">
        <div className="container mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-4xl font-headline font-bold text-primary uppercase tracking-tight">Debut Course Listing</h2>
              <p className="text-muted-foreground text-lg">
                We are launching with our flagship clinical module. More specialized education for modern eye clinics coming soon.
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
                src="https://picsum.photos/seed/vision-academy/800/1000" 
                alt="Focuslinks Academy Vision"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                data-ai-hint="medical laboratory"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-1 w-8 bg-secondary"></div>
                  <span className="text-sm font-bold uppercase tracking-widest">Global Standards</span>
                </div>
                <h3 className="text-2xl font-bold">Clinical Excellence</h3>
              </div>
            </div>
            <div className="space-y-10">
              <div className="space-y-4">
                <Badge className="bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20 px-4 py-1">
                  Our Purpose
                </Badge>
                <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary leading-tight">
                  Our Vision for <span className="text-secondary italic">Excellence</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To be the global benchmark for clinical excellence in eye care education, empowering the next generation of ophthalmologists and optometrists with evidence-based expertise and innovative practice methods.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <div className="h-12 w-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                    <Target className="h-6 w-6" />
                  </div>
                  <h4 className="font-bold text-lg">The Mission</h4>
                  <p className="text-sm text-muted-foreground">Bridging the gap between theoretical knowledge and real-world clinical application through structured, peer-reviewed curriculum.</p>
                </div>
                <div className="space-y-3">
                  <div className="h-12 w-12 rounded-2xl bg-secondary/5 flex items-center justify-center text-secondary">
                    <Eye className="h-6 w-6" />
                  </div>
                  <h4 className="font-bold text-lg">The Focus</h4>
                  <p className="text-sm text-muted-foreground">Focusing on high-impact diagnostic tools and surgical advancements that redefine patient outcomes in modern ophthalmology.</p>
                </div>
              </div>

              <div className="pt-6 border-t border-muted/30">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-full border-2 border-primary/20 flex items-center justify-center bg-primary/5">
                    <GraduationCap className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary uppercase tracking-tighter">Academic Integrity</p>
                    <p className="text-xs text-muted-foreground font-medium">Verified by International Clinical Guidelines</p>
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
          <h2 className="text-4xl md:text-5xl font-bold">Invest in your clinical excellence</h2>
          <p className="text-blue-100/80 max-w-2xl mx-auto text-lg leading-relaxed">
            Join Focuslinks Academy today and be part of our founding cohort. Elevate your practice standards with professional clinical training.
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
