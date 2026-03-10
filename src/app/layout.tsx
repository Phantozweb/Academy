import type {Metadata} from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Focuslinks Academy | Professional Identity & Visibility masterclass',
  description: 'Advance your clinical career with Focuslinks Academy. Professional masterclasses for optometrists on identity, authority, and professional visibility. Master the Long Game.',
  keywords: ['optometry masterclass', 'professional identity', 'eye care career', 'clinical authority', 'optometrist visibility', 'Beyond the Phoropter'],
  openGraph: {
    title: 'Focuslinks Academy | Beyond the Phoropter',
    description: 'Redefining the Role of the Modern Optometrist. Professional Identity & Visibility Masterclass.',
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
