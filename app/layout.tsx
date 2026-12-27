// The root layout, a server component. Adapted from the Next.js example of AI Connect (Apache-2.0, see NOTICE).

import type { Metadata } from 'next';
import { Alegreya, Caveat, Cinzel } from 'next/font/google';
import type { ReactNode } from 'react';
import { StoryChat } from './StoryChat.tsx';
import './globals.css';

// The lettering of the Inscriptions brand, and Alegreya for reading. Next.js downloads them at build time and serves them from this site.
const cinzel = Cinzel({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-title' });
const caveat = Caveat({ subsets: ['latin'], weight: '600', variable: '--font-hand' });
const alegreya = Alegreya({ subsets: ['latin'], variable: '--font-text' });

export const metadata: Metadata = {
  metadataBase: new URL('https://inscriptions-guide.vercel.app'),
  title: { default: 'Inscriptions Guide', template: '%s | Inscriptions Guide' },
  description: 'Places and legends of Nepal, from a small set of researched stories you can ask about.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  // The brand is drawn on paper, so the page and the chat panel stay light whatever the visitor's setting.
  return (
    <html lang="en" data-aic-theme="light" className={`${cinzel.variable} ${caveat.variable} ${alegreya.variable}`}>
      <body>
        {children}
        {/* Here and not in a page, so the chat stays while the visitor moves between stories. */}
        <StoryChat />
      </body>
    </html>
  );
}
