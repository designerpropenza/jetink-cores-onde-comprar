import type { Metadata } from 'next';
import { DirectResellersPage } from '@/components/DirectResellersPage';

export const metadata: Metadata = {
  title: 'Revendas Participantes | Necessaire C.O.R.E.S Jetink',
  description: 'Lista direta de revendas participantes da ação Necessaire C.O.R.E.S Jetink.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function RevendasLiberadasPage() {
  return <DirectResellersPage />;
}
