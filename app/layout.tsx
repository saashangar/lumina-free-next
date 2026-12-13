import './globals.css';
import type { Metadata } from 'next';
import { Fraunces } from 'next/font/google';
import { Providers } from './providers';
import { siteConfig } from '@/config/site';

const serif = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: siteConfig.meta.title,
  description: siteConfig.meta.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={serif.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
