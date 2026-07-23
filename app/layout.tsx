import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import AboutModal from '@/components/AboutModal';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'ixigo | AI-Native International Travel',
  description:
    'Discover, plan, and book international travel with AI-powered intelligence',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Footer />
        <AboutModal />
      </body>
    </html>
  );
}
