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

  // Animações progressivas de entrada nas dobras (GPU-composited + respeito a reduced-motion)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (elements.length === 0) return;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const viewportH = window.innerHeight;
    const pending: HTMLElement[] = [];

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportH * 0.92) {
        el.classList.add('is-revealed');
      } else {
        el.classList.add('reveal-ready');
        pending.push(el);
      }
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    pending.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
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
