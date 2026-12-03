import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Full Stack Starter',
  description: 'Next.js, Express, TypeScript, and MongoDB starter project',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
