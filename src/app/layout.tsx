import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import { Geist, Geist_Mono } from 'next/font/google';

import './globals.css';

import { Toaster } from '@/components/ui/sonner';
import { DIInitializer } from '@/core/di/di-initializer';
//import '@/core/di/providers';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'AccesoSport | Backoffice App',
  description:
    'Administra eventos deportivos de manera eficiente con AccesoSport Backoffice App.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <DIInitializer>{children}</DIInitializer>
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
