import type { Metadata, Viewport } from 'next';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'ASTRA APPAREL — Private Label Apparel & Sportswear Manufacturer | India',
  description:
    'Indian clothing manufacturer and global exporter in Noida NCR and Ludhiana. Woven womenswear, tailored shirts, sublimated jerseys, GOTS hoodies, and ethical private label production.',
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
        {children}
      </body>
    </html>
  );
}
