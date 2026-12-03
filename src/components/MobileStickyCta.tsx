'use client';

import { useEffect, useState } from 'react';

interface MobileStickyCtaProps {
  onScrollToForm: () => void;
}

export function MobileStickyCta({ onScrollToForm }: MobileStickyCtaProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const hero = document.getElementById('hero');
      const formSection = document.getElementById('dobra-form');
      if (!hero || !formSection) return;

      const heroRect = hero.getBoundingClientRect();
      const formRect = formSection.getBoundingClientRect();

      const pastHero = heroRect.bottom < 40;
      const inFormView = formRect.top <= window.innerHeight * 0.85 && formRect.bottom >= 0;

      setVisible(pastHero && !inFormView);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  return (
    <aside
      className={`mobile-sticky-bar${visible ? ' is-visible' : ''}`}
      aria-label="Ação rápida"
      aria-hidden={!visible}
    >
      <a
        href="#dobra-form"
        className="btn btn-primary btn-block"
        tabIndex={visible ? 0 : -1}
        onClick={(e) => {
          e.preventDefault();
          onScrollToForm();
        }}
      >
        <span>Ver revendas participantes</span>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 10h12M11 5l5 5-5 5" />
        </svg>
      </a>
    </aside>
  );
}
