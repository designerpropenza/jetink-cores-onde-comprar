'use client';

interface SiteHeaderProps {
  onScrollToForm: () => void;
}

export function SiteHeader({ onScrollToForm }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="wrap header-content">
        <a href="#hero" className="brand" aria-label="Jetink Special Liquids — Início">
          <img
            src="/assets/logo-jetink.png"
            alt="Jetink Special Liquids"
            className="brand-logo-img"
            width={156}
            height={36}
          />
        </a>

        <div className="cmyk-pills" aria-hidden="true">
          <span className="dot-c" />
          <span className="dot-m" />
          <span className="dot-y" />
          <span className="dot-k" />
        </div>

        <a
          href="#dobra-form"
          className="btn btn-sm btn-ghost header-cta-btn"
          onClick={(e) => {
            e.preventDefault();
            onScrollToForm();
          }}
        >
          Ver revendas participantes
        </a>
      </div>
    </header>
  );
}
