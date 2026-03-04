import type { Metadata } from 'next';
import { Manrope, Space_Grotesk } from 'next/font/google';
import './globals.css';

const headlineFont = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-headline',
  display: 'swap'
});

const bodyFont = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'Tony’s Plumbing NSW | Dundas Plumber | Emergency & Same-Day Service',
  description:
    'Tony’s Plumbing NSW provides fast, reliable plumbing in Dundas, Parramatta, Ermington, Ryde, Eastwood, Epping, and greater Sydney with emergency and same-day support.',
  openGraph: {
    title: 'Tony’s Plumbing NSW | Dundas Plumber | Emergency & Same-Day Service',
    description:
      'Trusted local plumber in Dundas for blocked drains, leaks, hot water systems, and same-day service across Sydney suburbs.',
    type: 'website',
    locale: 'en_AU',
    siteName: 'Tony’s Plumbing NSW'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headlineFont.variable} ${bodyFont.variable} bg-canvas text-ink antialiased`}>{children}</body>
    </html>
  );
}
