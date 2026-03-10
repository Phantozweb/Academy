
import { Eye, Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-white border-t py-12 px-4 md:px-8">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1 rounded-md text-primary-foreground">
              <Eye className="h-5 w-5" />
            </div>
            <span className="font-headline font-bold text-lg text-primary">Focuslinks</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Empowering eye care professionals through world-class clinical education and technological integration.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-primary">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="#" className="hover:text-primary transition-colors">Course Directory</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Upcoming Webinars</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Certification Programs</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Partner Clinics</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-primary">Resources</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="#" className="hover:text-primary transition-colors">Help Center</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Clinical Guides</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Case Studies</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Research Papers</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-primary">Contact Us</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> edu@focuslinks.com</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +1 (800) EYE-PROS</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> 123 Vision Way, San Francisco</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto border-t mt-12 pt-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Focuslinks Education Platform. All rights reserved.
      </div>
    </footer>
  );
}
