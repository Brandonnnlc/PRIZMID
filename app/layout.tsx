import type { Metadata } from 'next';
import '@fontsource/bowlby-one-sc/400.css';
import '@fontsource-variable/dm-sans/wght.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'PRYZMID — Interior Design Studio',
  description:
    'PRYZMID creates tactile, composed interiors shaped by light, material, and everyday ritual.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
