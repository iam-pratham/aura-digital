import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import Transition from '@/components/Transition';

export const metadata: Metadata = {
  title: 'Aura Digital | Growth Agency',
  description: 'Data-Driven. Human-Centric. Marketing Mastery That Converts.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Transition />
        <SmoothScroll />
        <div className="page">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
