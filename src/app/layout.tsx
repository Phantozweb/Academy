
import type {Metadata} from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Focuslinks Academy | Professional Eye Care Education & Certification',
  description: 'Advance your clinical expertise with Focuslinks Academy. Our newly launched platform offers evidence-based courses for eye care professionals. Join our first cohort today.',
  keywords: ['eye care education', 'ophthalmology courses', 'optometry training', 'clinical excellence', 'Focuslinks Academy'],
  openGraph: {
    title: 'Focuslinks Academy | Professional Eye Care Education',
    description: 'Premier clinical learning for eye care professionals. Now Open.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col bg-background overflow-x-hidden max-w-full">
        <Navbar />
        <main className="flex-grow overflow-x-hidden w-full max-w-full">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
