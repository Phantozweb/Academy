import { CourseDirectory } from '@/components/CourseDirectory';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Users, Award, ShieldCheck, GraduationCap, Sparkles, Target, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  // Website Search Schema
  const searchSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Focuslinks Academy",
    "url": "https://focuslinks.in",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://focuslinks.in/courses?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(searchSchema) }}
      />
      
      {/* Dynamic Hero Section - Full Academy Focus */}
      <section className="relative min-h-[600px] md:min-h-[750px] flex items-center overflow-hidden w-full py-20 md:py-0 bg-slate-950">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(39,110,202,0.15),transparent_50%),radial-gradient(circle_at_70%_70%,rgba(74,209,209,0.1),transparent_50%)]"></div>
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/15 rounded-full blur-[100px] animate-pulse [animation-delay:2s]"></div>
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-white">
          <div className="max-w-4xl space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10 text-white shadow-2xl">
              <Sparkles className="h-4 w-4 text-secondary animate-pulse" />
              <span className="text-[10px] md:text-sm font-black uppercase tracking-[0.2em]">Exclusive Academy Access</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-8xl font-black leading-[0.9] uppercase tracking-tighter">
                Redefining the <br />
                <span className="text-secondary italic">Modern Optometrist</span> <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">Clinical Excellence</span>
              </h1>
            </div>

            <p className="text-lg md:text-2xl text-blue-100/70 leading-relaxed max-w-2xl font-medium">
              The premier clinical portal for <span className="text-secondary italic">optometrists</span>. Explore specialized modules on identity, authority, and professional visibility. Join an exclusive circle of leaders mastering the future of eye care.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 pt-6">
              <Link href="/courses">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 md:h-16 px-10 rounded-2xl text-base md:text-xl w-full sm:w-auto font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-transform hover:scale-[1.02]">
                  Explore Masterclasses <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
              </Link>
              <Link href="#vision">
                <Button size="lg" variant="outline" className="bg-white/5 hover:bg-white/10 text-white border-white/20 backdrop-blur-md h-14 md:h-16 px-10 rounded-2xl text-base md:text-xl w-full font-black uppercase tracking-widest transition-colors">
                  Academy Vision
                </Button>
              </Link>
            </div>

            <div className="pt-12 flex flex-wrap gap-8 opacity-60">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-secondary" />
                <span className="text-xs font-black uppercase tracking-widest">450+ Enrolled</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-secondary" />
                <span className="text-xs font-black uppercase tracking-widest">Verified Modules</span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-secondary" />
                <span className="text-xs font-black uppercase tracking-widest">Professional Certification</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Advertisement Banner */}
      <section className="relative z-20 mt-8 md:-mt-16 mx-4 md:mx-12 overflow-hidden rounded-[2.5rem]">
        <div className="bg-gradient-to-r from-primary to-blue-900 shadow-2xl overflow-hidden border border-white/10">
          <div className="flex flex-col lg:flex-row items-center justify-between p-8 md:p-16 gap-10">
            <div className="flex-1 space-y-6 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Badge className="bg-secondary text-secondary-foreground font-black uppercase tracking-widest text-[10px] px-4 py-1">
                  FEATURED MASTERCLASS
                </Badge>
                <span className="text-blue-200 text-[10px] font-black uppercase tracking-[0.2em]">Identity & Authority</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none italic">
                Beyond the Phoropter: <br /> Redefining the Modern Optometrist
              </h2>
              <p className="text-blue-100/70 text-base md:text-lg max-w-2xl font-medium leading-relaxed">
                The career-defining professional identity masterclass for optometrists. Reclaim your clinical authority and master the strategy of professional visibility.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/courses/beyond-the-phoropter-redefining-the-role-of-the-modern-optometrist">
                  <Button className="w-full sm:w-auto bg-white text-primary hover:bg-blue-50 h-16 px-10 rounded-2xl text-sm font-black uppercase tracking-widest shadow-xl transition-all hover:scale-105">
                    Watch Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
            
            {/* Visual highlight on desktop */}
            <div className="hidden lg:block relative w-[400px] aspect-video rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl">
              <img 
                src="https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/Slideppt/1.png" 
                alt="Beyond the Phoropter"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
          <div className="absolute top-0 right-0 w-32 h-full bg-white/5 skew-x-12 transform translate-x-16 pointer-events-none"></div>
        </div>
      </section>

      {/* Active Modules Section */}
      <section className="py-20 md:py-32 px-4 md:px-8 bg-slate-50/50 w-full">
        <div className="container mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-primary/5 pb-12">
            <div className="max-w-2xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-2 w-12 bg-secondary rounded-full"></div>
                <h2 className="text-3xl md:text-5xl font-black text-primary uppercase tracking-tighter">Academy Catalog</h2>
              </div>
              <p className="text-muted-foreground text-lg md:text-xl font-medium">
                High-impact clinical learning. Explore specialized modules designed specifically for the professional growth and authority of modern optometrists.
              </p>
            </div>
          </div>
          <CourseDirectory />
        </div>
      </section>

      {/* Strategic Vision Section */}
      <section id="vision" className="py-20 md:py-32 bg-white relative overflow-hidden w-full">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/10 to-transparent"></div>
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
            <div className="relative h-[400px] md:h-[600px] rounded-[3rem] overflow-hidden shadow-[0_40px_80px_-20px_rgba(39,110,202,0.3)] group">
              <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                <div className="text-center space-y-4 px-12">
                   <div className="h-24 w-24 bg-primary rounded-[2rem] flex items-center justify-center text-white mx-auto shadow-2xl mb-6">
                      <Target className="h-12 w-12" />
                   </div>
                   <h3 className="text-2xl font-black text-primary uppercase tracking-tighter">Clinical Excellence</h3>
                   <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">The Academy Vision</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent"></div>
            </div>

            <div className="space-y-10 md:space-y-12">
              <div className="space-y-6">
                <Badge className="bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20 px-5 py-1.5 font-black uppercase tracking-widest">
                  Academy Vision
                </Badge>
                <h2 className="text-4xl md:text-6xl font-black text-primary leading-[0.9] uppercase tracking-tighter">
                  Learning that <br /> <span className="text-secondary italic">Develops Authority</span>
                </h2>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-medium">
                  Focuslinks Academy bridges the gap between clinical training and the professional recognition modern optometrists deserve as healthcare leaders.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <div className="h-14 w-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary shadow-inner">
                    <Target className="h-7 w-7" />
                  </div>
                  <h4 className="font-black text-xl text-primary uppercase tracking-tighter italic">Targeted Growth</h4>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed">Specifically curated modules to enhance clinical diagnostics and professional positioning for optometrists.</p>
                </div>
                <div className="space-y-4">
                  <div className="h-14 w-14 rounded-2xl bg-secondary/5 flex items-center justify-center text-secondary shadow-inner">
                    <TrendingUp className="h-7 w-7" />
                  </div>
                  <h4 className="font-black text-xl text-primary uppercase tracking-tighter italic">Career Advancement</h4>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed">Transforming evidence-based learning into recognized clinical authority for the optometry profession.</p>
                </div>
              </div>

              <div className="pt-10 border-t border-slate-100">
                <div className="flex items-center gap-6">
                  <div className="h-16 w-16 rounded-full border-4 border-primary/10 flex items-center justify-center bg-primary text-white shadow-xl shrink-0">
                    <GraduationCap className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-base font-black text-primary uppercase tracking-tighter">Live & Operational</p>
                    <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Join our Strategic Network of Optometrists</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-24 md:py-32 px-4 md:px-8 overflow-hidden relative w-full">
        <div className="absolute -right-20 -bottom-20 bg-secondary/20 h-96 w-96 rounded-full blur-[100px]"></div>
        <div className="absolute -left-20 -top-20 bg-secondary/20 h-96 w-96 rounded-full blur-[100px]"></div>
        <div className="container mx-auto text-center space-y-10 relative z-10">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none">
              Invest in your <br /> <span className="text-secondary italic">Clinical Future</span>
            </h2>
            <p className="text-blue-100/70 max-w-3xl mx-auto text-lg md:text-2xl leading-relaxed font-medium">
              Enroll in our exclusive intake and lead the future of professional excellence with Focuslinks Academy.
            </p>
          </div>
          <div className="flex justify-center gap-6">
            <Link href="/courses">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 h-16 md:h-20 px-12 rounded-2xl text-lg md:text-2xl shadow-2xl shadow-secondary/40 transition-all hover:scale-105 font-black uppercase tracking-widest">
                Access Academy Portal
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
