import { CourseDirectory } from '@/components/CourseDirectory';
import { BookOpen, GraduationCap, Laptop, Briefcase, Sparkles, TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function CoursesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Portal Header - SEO Optimized */}
      <section className="bg-primary pt-16 pb-24 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/10 skew-x-12 transform translate-x-1/2"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl space-y-4">
            <Badge className="bg-secondary text-secondary-foreground mb-4 uppercase tracking-widest font-bold border-none px-4 py-1">
              Newly Launched
            </Badge>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-white">
              Academy <span className="text-secondary">Course Portal</span>
            </h1>
            <p className="text-blue-100 text-lg md:text-xl max-w-2xl leading-relaxed">
              Welcome to Focuslinks Academy. We are excited to share that our platform is now live, offering career-developing courses designed exclusively for optometrists.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 md:px-8 -mt-12 pb-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-primary/5 flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-xl text-primary">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-primary">Optometry</div>
              <div className="text-xs text-muted-foreground uppercase">Core Learning</div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-primary/5 flex items-center gap-4">
            <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-primary">Career</div>
              <div className="text-xs text-muted-foreground uppercase tracking-tight">Development</div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-primary/5 flex items-center gap-4 opacity-50 grayscale cursor-not-allowed">
            <div className="bg-secondary/10 p-3 rounded-xl text-secondary">
              <Laptop className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-primary">Innovation</div>
              <div className="text-xs text-muted-foreground uppercase tracking-tight">Coming Soon</div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-primary/5 flex items-center gap-4 opacity-50 grayscale cursor-not-allowed">
            <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
              <Briefcase className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-primary">Business</div>
              <div className="text-xs text-muted-foreground uppercase tracking-tight">Coming Soon</div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex items-center gap-2 text-primary font-bold mb-2">
            <Sparkles className="h-5 w-5 text-secondary animate-pulse" />
            <h2 className="text-2xl uppercase tracking-tight">Optometrist Enrollment</h2>
          </div>
          <p className="text-muted-foreground">Join our initial cohort and start your career-defining journey today.</p>
        </div>

        <CourseDirectory />
      </section>
    </div>
  );
}
