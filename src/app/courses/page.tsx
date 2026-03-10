import { CourseDirectory } from '@/components/CourseDirectory';
import { BookOpen, GraduationCap, Laptop, Briefcase } from 'lucide-react';

export default function CoursesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Portal Header */}
      <section className="bg-primary pt-16 pb-24 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/10 skew-x-12 transform translate-x-1/2"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-white">
              Academy <span className="text-secondary">Course Portal</span>
            </h1>
            <p className="text-blue-100 text-lg md:text-xl max-w-2xl leading-relaxed">
              Professional curriculum designed for clinical excellence and practice growth. Access your learning dashboard and accredited modules here.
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
              <div className="text-sm font-semibold text-primary">Clinical</div>
              <div className="text-xs text-muted-foreground">Advanced Care</div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-primary/5 flex items-center gap-4">
            <div className="bg-secondary/10 p-3 rounded-xl text-secondary">
              <Laptop className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm font-semibold text-primary">Technology</div>
              <div className="text-xs text-muted-foreground">Digital Integration</div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-primary/5 flex items-center gap-4">
            <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm font-semibold text-primary">Certified</div>
              <div className="text-xs text-muted-foreground">Professional Training</div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-primary/5 flex items-center gap-4">
            <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600">
              <Briefcase className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm font-semibold text-primary">Business</div>
              <div className="text-xs text-muted-foreground">Clinic Efficiency</div>
            </div>
          </div>
        </div>

        <CourseDirectory />
      </section>
    </div>
  );
}
