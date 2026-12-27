import { version } from '../.generated/version.json';
import type { Metadata } from 'next';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/source-serif-4';
import './globals.css';
import './wiki.css';
export const metadata: Metadata = {
  title: 'CanPrep · Psychiatry',
  description:
    'A study companion for the Canadian Royal College psychiatry examination.',
  robots: 'noindex,nofollow',
  icons: { icon: '/favicon.svg' },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-CA">
      <head>
        <link
          rel="preload"
          as="fetch"
          href={'/curriculum.json?v=' + version}
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
