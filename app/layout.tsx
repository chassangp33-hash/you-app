import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import MobileNav from '@/components/MobileNav';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-nunito',
});

export const metadata: Metadata = {
  title: 'Yoou — Trouve ton élan',
  description: "L'app qui t'aide à te connaître pour mieux t'orienter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${nunito.variable} h-full`}>
      <body className="bg-creme min-h-screen font-sans antialiased">
        <Header />
        <main className="pt-16 pb-20 md:pb-0">
          {children}
        </main>
        <MobileNav />
      </body>
    </html>
  );
}
