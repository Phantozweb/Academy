import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-white border-t py-12 px-4 md:px-8">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1 rounded-md text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-headline font-bold text-lg text-primary">Focuslinks</span>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Academy</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The premier clinical learning environment for eye care professionals. Empowering excellence through evidence-based education.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-primary">Academy</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/courses" className="hover:text-primary transition-colors">Course Catalog</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">CME Certifications</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Instructor Directory</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Scholarships</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-primary">Resources</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="#" className="hover:text-primary transition-colors">Learning Dashboard</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Clinical Guides</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Student Support</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Research Archives</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-primary">Contact Academy</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> academy@focuslinks.in</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91-XXX-XXX-XXXX</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Education Block, Focuslinks HQ</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto border-t mt-12 pt-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Focuslinks Academy. All rights reserved.
      </div>
    </footer>
  );
}
