import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import Script from 'next/script';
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
  alternates: {
    canonical: '/',
  },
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
  robots: {
    index: true,
    follow: true,
  },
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

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || '';
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${bricolage.variable} ${instrument.variable}`}>
      <body>
        <a href="#dobra-form" className="skip-link">
          Ir direto para o formulário de revendas
        </a>

        {children}

        {/* Google Analytics 4 (ative definindo NEXT_PUBLIC_GA4_ID no build) */}
        {GA4_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA4_ID}');`}
            </Script>
          </>
        ) : null}

        {/* Meta Pixel (ative definindo NEXT_PUBLIC_META_PIXEL_ID no build) */}
        {META_PIXEL_ID ? (
          <Script id="meta-pixel-init" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
          </Script>
        ) : null}
      </body>
    </html>
  );
}
