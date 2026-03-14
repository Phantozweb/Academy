import { GraduationCap } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-white border-t py-16 px-4 md:px-8">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-xl text-primary-foreground shadow-sm">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-headline font-black text-xl text-black tracking-tighter uppercase">Academy</span>
              <span className="text-[10px] font-bold text-muted-foreground lowercase tracking-widest border-t border-muted/20">focuslinks.in</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs font-medium">
            The premier clinical learning environment for eye care professionals. Empowering excellence through evidence-based education and professional positioning.
          </p>
        </div>

        <div>
          <h4 className="font-black text-primary uppercase tracking-widest text-xs mb-6 italic">Academy Portal</h4>
          <ul className="space-y-4 text-sm font-bold uppercase tracking-tight">
            <li><Link href="/courses" className="text-muted-foreground hover:text-primary transition-colors">Course Catalog</Link></li>
            <li><Link href="/courses/beyond-the-phoropter-redefining-the-role-of-the-modern-optometrist" className="text-muted-foreground hover:text-primary transition-colors italic">Beyond the Phoropter</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-black text-primary uppercase tracking-widest text-xs mb-6 italic">Strategic Resources</h4>
          <ul className="space-y-4 text-sm font-bold uppercase tracking-tight">
            <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Learning Dashboard</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Professional Guides</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto border-t mt-16 pt-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} Focuslinks Academy. Professional Identity & Visibility.
          </p>
          <div className="flex gap-6 text-[10px] font-black text-muted-foreground/40 uppercase tracking-widest">
            <span className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Terms of Access</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
