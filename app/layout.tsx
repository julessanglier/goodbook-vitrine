import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Good Book - Le magazine qui vous donne une bonne vie à Orléans',
  description: 'Magazine mensuel gratuit d\'Orléans : découvrez les bons plans, interviews d\'artisans locaux, événements et tout ce qui fait le charme de notre ville.',
  keywords: 'Orléans, magazine, gratuit, bons plans, artisans, événements, culture, lifestyle',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23f97316'><path d='M4 19.5A2.5 2.5 0 0 1 6.5 17H20a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 1 4 4.5v15Z'/></svg>" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}