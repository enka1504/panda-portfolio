import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ryan Joseph Smith | AI & Full-Stack Engineer',
  description:
    'Modern portfolio for Ryan Joseph Smith featuring AI systems, real-time platforms, and full-stack engineering work.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
