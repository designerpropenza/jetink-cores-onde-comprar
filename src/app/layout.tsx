import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import { AvisoPrivacidade } from '@/components/AvisoPrivacidade';
import { TrackingInit } from '@/components/TrackingInit';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
});

const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#070a0f',
  width: 'device-width',
  initialScale: 1,
};

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://acaonecessaire2027.jetink.com.br';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Onde Comprar | Necessaire C.O.R.E.S Jetink',
  description:
    'Na compra do kit de tintas Jetink em uma revenda participante, você leva a Necessaire C.O.R.E.S Jetink e libera aulas gravadas. Veja as revendas do seu estado.',
  keywords: [
    'Jetink',
    'Onde comprar Jetink',
    'Necessaire CORES Jetink',
    'tintas sublimáticas',
    'revendas participantes Jetink',
    'sublimação',
  ],
  authors: [{ name: 'Jetink Special Liquids' }],
  icons: {
    icon: [
      { url: '/assets/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/assets/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    apple: [{ url: '/assets/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    locale: 'pt_BR',
    siteName: 'Jetink Special Liquids',
    title: 'Comprou tinta Jetink, ganhou um produto novo pra vender',
    description:
      'Na compra do kit de tintas Jetink em uma revenda participante, você leva a Necessaire C.O.R.E.S Jetink e libera aulas gravadas.',
    images: [
      {
        url: '/assets/necessaire-cores-kit.png',
        alt: 'Necessaire C.O.R.E.S Jetink com os quatro frascos de tinta CMYK',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Comprou tinta Jetink, ganhou um produto novo pra vender',
    description:
      'Na compra do kit de tintas Jetink em uma revenda participante, você leva a Necessaire C.O.R.E.S Jetink e libera aulas gravadas.',
    images: ['/assets/necessaire-cores-kit.png'],
  },
};

const GTM_SNIPPET = `(function (w, d, s, l, i) {
  if (!i || i === 'XXXXXXX' || /^__GTM_/.test(i)) return;
  w[l] = w[l] || [];
  w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  var f = d.getElementsByTagName(s)[0], j = d.createElement(s);
  j.async = true;
  j.src = '/jt/l.php?c=' + i;
  f.parentNode.insertBefore(j, f);
})(window, document, 'script', 'dataLayer', '__GTM_CODE__');`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${bricolage.variable} ${instrument.variable}`}>
      <head>
        <script src="/assets/tracking-env.js" />
        <script dangerouslySetInnerHTML={{ __html: GTM_SNIPPET }} />
      </head>
      <body>
        <TrackingInit />
        {children}
        <AvisoPrivacidade />
      </body>
    </html>
  );
}
