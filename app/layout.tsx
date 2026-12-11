import type { Metadata, Viewport } from 'next';
import { Rajdhani, Inter, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { ServiceTransitionProvider } from '@/components/providers/service-transition-provider';
import { Navigation } from '@/components/navigation';
import { SmoothScroll } from '@/components/providers/smooth-scroll';
import { Footer } from '@/components/footer';
import { LoadingScreen } from '@/components/loading-screen';
import { CustomCursor } from '@/components/ui/custom-cursor';
import { PageTransitionBar } from '@/components/ui/page-transition';

const rajdhani = Rajdhani({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-rajdhani',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

// The dream half of the brand. Italic only, for single emphasised words -
// never body text, where it would fight Rajdhani instead of offsetting it.
const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-serif',
});

const SITE_TITLE = 'akashic dreams | creare site-uri și aplicații în bistrița-năsăud';
const SITE_DESCRIPTION =
  'studio de software și creație din sângeorz-băi. creare site-uri, aplicații mobile, identitate vizuală, fotografie, video și social media pentru afaceri din bistrița-năsăud.';

// viewportFit 'cover' lets the page fill the screen on notched iphones, so the
// fixed nav can sit flush at the very top instead of leaving a strip of page
// visible above it. The nav then pads itself down by the safe-area inset.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: '%s | akashic dreams',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'creare site web bistrita',
    'creare site-uri bistrita-nasaud',
    'aplicatii mobile romania',
    'identitate vizuala bistrita',
    'social media bistrita',
    'fotografie evenimente bistrita-nasaud',
    'sangeorz-bai',
    'akashic dreams',
  ],
  metadataBase: new URL('https://akashicdreams.dev'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ro_RO',
    url: 'https://akashicdreams.dev',
    siteName: 'akashic dreams',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'akashic dreams' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/opengraph-image'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" suppressHydrationWarning>
      <body className={`${rajdhani.variable} ${inter.variable} ${instrumentSerif.variable} antialiased`}>
        {/* Local business structured data - helps google connect the studio to the area it serves */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: 'akashic dreams',
              description:
                'te ajutăm să visezi: site-uri, aplicații mobile, identitate vizuală, fotografie, video și social media.',
              url: 'https://akashicdreams.dev',
              email: 'admin@akashicdreams.dev',
              telephone: '+40741963166',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'strada plopului 2h',
                addressLocality: 'sângeorz-băi',
                addressRegion: 'bistrița-năsăud',
                addressCountry: 'RO',
              },
              areaServed: [
                { '@type': 'AdministrativeArea', name: 'bistrița-năsăud' },
              ],
              sameAs: [
                'https://www.linkedin.com/company/akashic-dreams/',
                'https://www.instagram.com/akashicdreams.dev/',
                'https://www.facebook.com/profile.php?id=61586506872768',
              ],
            }),
          }}
        />
        <ThemeProvider>
          <ServiceTransitionProvider>
            <SmoothScroll />
            <CustomCursor />
            <PageTransitionBar />
            <LoadingScreen />
            <Navigation />
            <main className="pt-[88px]">{children}</main>
            <Footer />
          </ServiceTransitionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
