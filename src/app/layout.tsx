import type { Metadata, Viewport } from 'next';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { BackToTopButton } from '@/components/ui/BackToTopButton';
import './globals.css';

export const metadata: Metadata = {
  title: 'ASTRA APPAREL — Private Label Apparel & Sportswear Manufacturer',
  description:
    'Private label clothing manufacturer and global exporter. Woven womenswear, tailored shirts, sublimated jerseys, GOTS hoodies, and ethical OEM/ODM production.',
  keywords: [
    'clothing manufacturer India',
    'private label apparel',
    'sublimated jersey manufacturer',
    'GOTS organic clothing',
    'SEDEX apparel exporter',
    'OEM ODM fashion manufacturer',
  ],
};

export const viewport: Viewport = {
  themeColor: '#EAE6DE',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-bone text-ink antialiased selection:bg-cerulean/20 selection:text-ink">
        <SmoothScrollProvider />
        <div className="flex min-h-screen flex-col bg-bone">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <BackToTopButton />
        </div>
      </body>
    </html>
  );
}
