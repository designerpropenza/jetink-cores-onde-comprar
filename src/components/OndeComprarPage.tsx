'use client';

import { useCallback, useEffect, useState } from 'react';
import { resolveRegionalBadge } from '@/data/brazilStates';
import { BenefitsSection } from '@/components/BenefitsSection';
import { HeroSection } from '@/components/HeroSection';
import { MobileStickyCta } from '@/components/MobileStickyCta';
import { ResellerGateSection } from '@/components/ResellerGateSection';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { StepsSection } from '@/components/StepsSection';

export function OndeComprarPage() {
  const [badgeText, setBadgeText] = useState('NECESSAIRE C.O.R.E.S JETINK');
  const [preselectedUf, setPreselectedUf] = useState<string | undefined>(undefined);

  // Suporte à variação de título/selo por região via URL (?regiao=sul ou ?uf=SP)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const regionParam = params.get('regiao') || params.get('uf') || params.get('estado');
    const resolved = resolveRegionalBadge(regionParam);
    setBadgeText(resolved.badgeText);
    if (resolved.preselectedUf) {
      setPreselectedUf(resolved.preselectedUf);
    }
  }, []);

  const handleScrollToForm = useCallback(() => {
    const target = document.getElementById('dobra-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        const nameInput = document.getElementById('campo-nome') as HTMLInputElement | null;
        if (nameInput && !nameInput.value) {
          nameInput.focus({ preventScroll: true });
        }
      }, 450);
    }
  }, []);

  return (
    <>
      <SiteHeader onScrollToForm={handleScrollToForm} />

      <main>
        {/* Dobra 1: Hero */}
        <HeroSection badgeText={badgeText} onScrollToForm={handleScrollToForm} />

        {/* Dobra 2: O que você leva */}
        <BenefitsSection onScrollToForm={handleScrollToForm} />

        {/* Dobra 3: Como participar (3 passos + aviso) */}
        <StepsSection onScrollToForm={handleScrollToForm} />

        {/* Dobra 4: Formulário + Preview bloqueado -> Lista liberada no mesmo lugar */}
        <ResellerGateSection preselectedUf={preselectedUf} />
      </main>

      <SiteFooter />
      <MobileStickyCta onScrollToForm={handleScrollToForm} />
    </>
  );
}
