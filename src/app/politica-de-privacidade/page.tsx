import type { Metadata } from 'next';
import { PrivacidadePageClient } from '@/components/PrivacidadePageClient';

export const metadata: Metadata = {
  title: 'Política de Privacidade · Jetink Special Liquids',
  description: 'Política de Privacidade e configuração de preferências de cookies da Jetink.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function PoliticaDePrivacidadePage() {
  return <PrivacidadePageClient />;
}
