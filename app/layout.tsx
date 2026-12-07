import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import './globals.css';
import HistatsTracker from '@/components/HistatsTracker';
import ClickadillaScript from '@/components/ClickadillaScript';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://moviekuy.sociosquad.net';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  title: {
    default: 'MovieKuy — Streaming Film & TV Series Sub Indo Gratis',
    template: '%s | MovieKuy',
  },
  description:
    'Platform katalog dan streaming film Hollywood, serial TV Asia, dan drama internasional subtitle Indonesia berkualitas HD.',
  keywords: ['nonton film gratis', 'streaming film sub indo', 'moviekuy', 'katalog film hd'],
  authors: [{ name: 'MovieKuy Network', url: siteUrl }],
  creator: 'MovieKuy Network',
  publisher: 'SocioSquad Network',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  verification: {
    google: 'KODE_VERIFIKASI_GOOGLE_KAMU',
    yandex: '31330415d6209dfb',
    other: {
      'msvalidate.01': 'KODE_VERIFIKASI_BING_KAMU',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: siteUrl,
    title: 'MovieKuy — Nonton Film & Serial TV Sub Indo Gratis',
    description:
      'Streaming film Hollywood terbaru, Drakor, hingga serial TV internasional kualitas HD gratis.',
    siteName: 'MovieKuy',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MovieKuy — Nonton Film & Serial TV Sub Indo Gratis',
    description:
      'Streaming film Hollywood terbaru, Drakor, hingga serial TV internasional kualitas HD gratis.',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'MovieKuy Network',
      alternateName: 'MovieKuy',
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/icon.svg`,
      },
      email: 'admin@sociosquad.net',
      parentOrganization: {
        '@type': 'Organization',
        name: 'SocioSquad',
        url: 'https://sociosquad.net',
      },
      sameAs: [
        'https://sociosquad.net',
        'https://github.com/yosheindra-cmyk/moviekuy',
      ],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          email: 'admin@sociosquad.net',
          url: `${siteUrl}/contact`,
          availableLanguage: ['Indonesian', 'English'],
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'MovieKuy',
      description: 'Katalog dan streaming film HD serta serial TV dengan dukungan multibahasa.',
      publisher: {
        '@id': `${siteUrl}/#organization`,
      },
      inLanguage: ['id-ID', 'en-US'],
      potentialAction: {
        '@type': 'SearchAction',
        target: `${siteUrl}/?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/#webpage`,
      url: siteUrl,
      name: 'MovieKuy — Streaming Film & TV Series Sub Indo Gratis',
      isPartOf: {
        '@id': `${siteUrl}/#website`,
      },
      about: {
        '@id': `${siteUrl}/#organization`,
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-PDQ74TGP');
            `,
          }}
        />
        <link rel="preconnect" href="https://image.tmdb.org" />
        <link rel="dns-prefetch" href="https://vidlink.pro" />
        <link rel="dns-prefetch" href="https://js.wpadmngr.com" />
      </head>

      <body className="bg-[#070b14] text-slate-100 antialiased selection:bg-sky-500 selection:text-white flex flex-col min-h-screen">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PDQ74TGP"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        <div className="flex-grow">{children}</div>

        <HistatsTracker />
        <ClickadillaScript />

        <Script src="/admanager.js" strategy="afterInteractive" data-cfasync="false" />

        <footer className="w-full bg-slate-950 border-t border-slate-900/80 py-8 px-4 text-center mt-auto z-10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span>
              <span className="font-bold text-slate-300 tracking-wider">MOVIEKUY NETWORK</span>
            </div>

            <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <Link href="/explore" className="hover:text-sky-400 transition">
                Explore
              </Link>
              <Link href="/about" className="hover:text-sky-400 transition">
                About
              </Link>
              <Link href="/contact" className="hover:text-sky-400 transition">
                Contact
              </Link>
              <Link href="/terms" className="hover:text-sky-400 transition">
                Terms
              </Link>
              <Link href="/dmca" className="hover:text-sky-400 transition underline decoration-slate-800">
                DMCA Privacy
              </Link>
              <a href="mailto:admin@sociosquad.net" className="text-slate-400 hover:text-sky-400 transition">
                admin@sociosquad.net
              </a>
            </nav>

            <p>© {new Date().getFullYear()} MovieKuy. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
