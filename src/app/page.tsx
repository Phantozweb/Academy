
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CourseDirectory } from '@/components/CourseDirectory';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star, Users, Award, ShieldCheck } from 'lucide-react';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <Image
          src={heroImg?.imageUrl || ''}
          alt="Focuslinks Hero"
          fill
          className="object-cover brightness-[0.3]"
          priority
          data-ai-hint={heroImg?.imageHint}
        />
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-white">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm px-4 py-2 rounded-full border border-secondary/30 text-secondary-foreground">
              <Star className="h-4 w-4 fill-secondary" />
              <span className="text-sm font-semibold text-white">#1 Platform for Eye Care Education</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-headline font-bold leading-tight">
              Elevate Your <span className="text-secondary">Clinical Excellence</span>
            </h1>
            <p className="text-lg text-blue-50/80 leading-relaxed max-w-xl">
              Access premium, evidence-based courses designed by leading ophthalmologists and optometry experts. Stay at the forefront of vision science.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 px-8 rounded-full text-lg">
                Explore Courses <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-md h-14 px-8 rounded-full text-lg">
                View Schedule
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-b">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center space-y-2">
              <Users className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold text-primary">15k+</div>
              <div className="text-sm text-muted-foreground font-medium">Active Students</div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <Award className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold text-primary">120+</div>
              <div className="text-sm text-muted-foreground font-medium">Certifications</div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <ShieldCheck className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold text-primary">98%</div>
              <div className="text-sm text-muted-foreground font-medium">Success Rate</div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <Star className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold text-primary">4.9/5</div>
              <div className="text-sm text-muted-foreground font-medium">User Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="container mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-4xl font-headline font-bold text-primary">Browse Our Curriculum</h2>
            <p className="text-muted-foreground">
              Discover a wide range of specialized modules tailored for clinical practitioners, technicians, and medical office staff.
            </p>
          </div>

          <CourseDirectory />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-20 px-4 md:px-8 overflow-hidden relative">
        <div className="absolute -right-20 -bottom-20 bg-secondary/10 h-80 w-80 rounded-full blur-3xl"></div>
        <div className="absolute -left-20 -top-20 bg-secondary/10 h-80 w-80 rounded-full blur-3xl"></div>
        <div className="container mx-auto text-center space-y-8 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to advance your practice?</h2>
          <p className="text-blue-100/80 max-w-xl mx-auto">
            Join thousands of professionals who trust Focuslinks for their ongoing clinical development and technology updates.
          </p>
          <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 h-14 px-10 rounded-full text-lg shadow-xl shadow-secondary/20 transition-all hover:scale-105">
            Enroll Now
          </Button>
        </div>
      </section>
    </div>
  );
}
