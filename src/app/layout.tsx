import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
const fredoka = localFont({
  src: [
    {
      path: '../../node_modules/@fontsource/fredoka/files/fredoka-latin-400-normal.woff2',
      weight: '400',
    },
    {
      path: '../../node_modules/@fontsource/fredoka/files/fredoka-latin-500-normal.woff2',
      weight: '500',
    },
  ],
  variable: '--font-fredoka',
  display: 'swap',
});
const nunito = localFont({
  src: [
    {
      path: '../../node_modules/@fontsource/nunito/files/nunito-latin-400-normal.woff2',
      weight: '400',
    },
    {
      path: '../../node_modules/@fontsource/nunito/files/nunito-latin-600-normal.woff2',
      weight: '600',
    },
    {
      path: '../../node_modules/@fontsource/nunito/files/nunito-latin-700-normal.woff2',
      weight: '700',
    },
  ],
  variable: '--font-nunito',
  display: 'swap',
});
const caveat = localFont({
  src: '../../node_modules/@fontsource/caveat/files/caveat-latin-400-normal.woff2',
  variable: '--font-caveat',
  display: 'swap',
});
export const metadata: Metadata = {
  title: 'Our Little Memories · TK Pelita Ceria',
  description:
    'Small steps, big dreams. An illustrated, interactive kindergarten yearbook for the class of 2026.',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable} ${caveat.variable}`}>
      <head>
        <link rel="preload" href="/yearbook/illustrations/cover.svg" as="image" />
      </head>
      <body>{children}</body>
    </html>
  );
}
