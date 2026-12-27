import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { RopeClimberScrollbar } from '@/components/RopeClimberScrollbar';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Repday — Strength Tracking That Actually Shows Up With You',
  description:
    'Log sets in two taps, browse 1,324 illustrated movements, take guilt-free rest days, or track workouts and PRs directly in Claude via Repday’s hosted MCP.',
  metadataBase: new URL('https://repday.expo.app'),
  openGraph: {
    title: 'Repday — Strength Tracking That Actually Shows Up With You',
    description:
      'Gym-floor speed, 1,324 illustrated movements, lock-screen rest push alerts, built-in AI Coach, and Hosted MCP for Claude.',
    url: 'https://repday.expo.app',
    siteName: 'Repday',
    type: 'website',
    images: [{ url: '/assets/mascot-stand.jpg', width: 1408, height: 768, alt: 'Repday mascot' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Repday — Workout Tracker for Real Gym Floors & Claude MCP',
    description:
      'Two-tap set logging, Apple Notes AI split import, lock-screen rest push alerts, and 17 live MCP tools for Claude.',
    images: ['/assets/mascot-stand.jpg'],
  },
  icons: {
    icon: '/assets/mascot-face.jpg',
    apple: '/assets/mascot-face.jpg',
  },
};

export const viewport: Viewport = {
  themeColor: '#FCFCFA',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased bg-white text-ink selection:bg-cobalt selection:text-white">
        {children}
        <RopeClimberScrollbar />
      </body>
    </html>
  );
}
