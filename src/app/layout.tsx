import type {Metadata} from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { TrackingProvider } from '@/components/TrackingProvider';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: {
    default: 'Focuslinks Academy | Professional Portal for Modern Optometrists',
    template: '%s | Focuslinks Academy'
  },
  description: 'Advance your clinical career with Focuslinks Academy. The premier portal for optometrists on identity, authority, and professional visibility. Master the Long Game beyond the phoropter.',
  keywords: ['optometrist masterclass', 'professional identity for optometrists', 'eye care career', 'clinical authority', 'optometrist visibility', 'Beyond the Phoropter', 'optometry leadership', 'optometrist identity', 'optometry academy'],
  authors: [{ name: 'Focuslinks Academy' }],
  creator: 'Focuslinks Academy',
  publisher: 'Focuslinks Academy',
  openGraph: {
    title: 'Focuslinks Academy | Professional Masterclasses for Optometrists',
    description: 'Redefining the Role of the Modern Optometrist. Professional Identity & Visibility Masterclass. Secure exclusive intake access.',
    url: 'https://focuslinks.in',
    siteName: 'Focuslinks Academy',
    images: [
      {
        url: 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/Slideppt/1.png',
        width: 1200,
        height: 630,
        alt: 'Beyond the Phoropter Masterclass',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Focuslinks Academy | Master the Long Game',
    description: 'Advance your clinical career with professional masterclasses on identity and authority for optometrists.',
    images: ['https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/Slideppt/1.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Global Organization Schema
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Focuslinks Academy",
    "url": "https://focuslinks.in",
    "logo": "https://picsum.photos/seed/focus-logo/256/256",
    "description": "The premier clinical learning environment for optometrists and eye care professionals. Empowering excellence through evidence-based education.",
    "sameAs": [
      "https://twitter.com/focuslinks",
      "https://linkedin.com/company/focuslinks"
    ]
  };

  return (
    <html lang="en" className="overflow-x-hidden">
      <head>
        <meta name="google-site-verification" content="8mO8b4Ylc2hheiV-tqdNspyLlP22f8oE8-M8PRiab-U" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col bg-background overflow-x-hidden max-w-full">
        <Suspense fallback={null}>
          <TrackingProvider>
            <Navbar />
            <main className="flex-grow overflow-x-hidden w-full max-w-full">
              {children}
            </main>
            <Footer />
          </TrackingProvider>
        </Suspense>
      </body>
    </html>
  );
}
