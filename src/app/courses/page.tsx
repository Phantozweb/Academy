import { CourseDirectory } from '@/components/CourseDirectory';
import { BookOpen, GraduationCap, Laptop, Briefcase, Sparkles, TrendingUp, ShieldCheck, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function CoursesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      {/* Portal Header - Premium Aesthetic */}
      <section className="bg-primary pt-20 pb-24 md:pb-32 px-4 md:px-8 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/10 skew-x-12 transform translate-x-1/4 pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="container mx-auto relative z-10 text-center md:text-left">
          <div className="max-w-4xl mx-auto md:mx-0 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white shadow-xl">
              <Sparkles className="h-4 w-4 text-secondary animate-pulse" />
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">Live Academy Portal</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-headline font-black text-white leading-tight uppercase tracking-tighter">
              Academy <span className="text-secondary italic">Course Portal</span>
            </h1>
            
            <p className="text-blue-100 text-lg md:text-xl max-w-2xl leading-relaxed font-medium">
              Advance your clinical career with <span className="text-secondary">Exclusive Access</span> to specialized modules designed for optometrists and eye care leaders.
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
               <div className="flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-xl border border-white/5 backdrop-blur-sm">
                  <ShieldCheck className="h-4 w-4 text-secondary" />
                  <span className="text-[10px] text-white font-black uppercase tracking-widest">Verified Content</span>
               </div>
               <div className="flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-xl border border-white/5 backdrop-blur-sm">
                  <GraduationCap className="h-4 w-4 text-secondary" />
                  <span className="text-[10px] text-white font-black uppercase tracking-widest">CME Eligibility</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="container mx-auto px-4 md:px-8 py-12 relative z-20">
        {/* Course Directory Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b pb-8 border-primary/5">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
               <div className="h-1.5 w-8 bg-secondary rounded-full"></div>
               <h2 className="text-2xl md:text-3xl font-black text-primary uppercase tracking-tighter">Available Modules</h2>
            </div>
            <p className="text-muted-foreground font-medium max-w-xl">
               Join our exclusive class and access evidence-based modules designed specifically for the professional growth of optometrists.
            </p>
          </div>
          
          <div className="bg-secondary/5 px-6 py-3 rounded-full border border-secondary/10 flex items-center gap-3 w-fit">
             <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                   <div key={i} className="h-6 w-6 rounded-full bg-primary/20 border-2 border-white flex items-center justify-center text-[8px] font-black text-primary">
                      {i}
                   </div>
                ))}
             </div>
             <span className="text-[10px] font-black uppercase tracking-widest text-primary">450+ Enrolled Optometrists</span>
          </div>
        </div>

        {/* Quick Filter Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="bg-white p-6 rounded-[2rem] shadow-xl border border-primary/5 flex items-center gap-4 group hover:border-primary/20 transition-all cursor-pointer w-full">
            <div className="bg-primary/5 p-4 rounded-2xl text-primary group-hover:scale-110 transition-transform shrink-0">
              <BookOpen className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-black text-primary uppercase tracking-tight truncate">Clinical</div>
              <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest truncate">Optometry Core</div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-[2rem] shadow-xl border border-primary/5 flex items-center gap-4 group hover:border-emerald-200 transition-all cursor-pointer w-full">
            <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-600 group-hover:scale-110 transition-transform shrink-0">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-black text-primary uppercase tracking-tight truncate">Career</div>
              <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest truncate">Development</div>
            </div>
          </div>
          
          <div className="bg-white/60 p-6 rounded-[2rem] shadow-sm border border-dashed border-muted-foreground/20 flex items-center gap-4 grayscale opacity-60 w-full">
            <div className="bg-muted p-4 rounded-2xl text-muted-foreground shrink-0">
              <Laptop className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-black text-muted-foreground uppercase tracking-tight truncate">Tech</div>
              <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest truncate">Coming Soon</div>
            </div>
          </div>
          
          <div className="bg-white/60 p-6 rounded-[2rem] shadow-sm border border-dashed border-muted-foreground/20 flex items-center gap-4 grayscale opacity-60 w-full">
            <div className="bg-muted p-4 rounded-2xl text-muted-foreground shrink-0">
              <Briefcase className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-black text-muted-foreground uppercase tracking-tight truncate">Practice</div>
              <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest truncate">Coming Soon</div>
            </div>
          </div>
        </div>

        {/* Directory Search & Filter Integrated */}
        <CourseDirectory />
      </section>
      
      {/* Academy Stats / Footer Promotion */}
      <section className="bg-slate-900 py-16 px-4">
         <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center space-y-2">
               <div className="text-3xl font-black text-white">01</div>
               <div className="text-[10px] text-secondary font-black uppercase tracking-[0.3em]">Debut Masterclass</div>
            </div>
            <div className="text-center space-y-2">
               <div className="text-3xl font-black text-white">100%</div>
               <div className="text-[10px] text-secondary font-black uppercase tracking-[0.3em]">Verified Content</div>
            </div>
            <div className="text-center space-y-2">
               <div className="text-3xl font-black text-white">24/7</div>
               <div className="text-[10px] text-secondary font-black uppercase tracking-[0.3em]">Dashboard Access</div>
            </div>
            <div className="text-center space-y-2">
               <div className="text-3xl font-black text-white">11+</div>
               <div className="text-[10px] text-secondary font-black uppercase tracking-[0.3em]">Learning Assets</div>
            </div>
         </div>
      </section>
    </div>
  );
}
