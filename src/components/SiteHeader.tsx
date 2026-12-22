'use client';

interface SiteHeaderProps {
  onScrollToForm?: () => void;
  showCta?: boolean;
  brandHref?: string;
}

export function SiteHeader({
  onScrollToForm,
  showCta = true,
  brandHref = '#hero',
}: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="wrap header-content">
        <a href={brandHref} className="brand" aria-label="Jetink Special Liquids — Início">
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

        {showCta ? (
          <a
            href="#dobra-form"
            className="btn btn-sm btn-ghost header-cta-btn"
            onClick={(e) => {
              if (onScrollToForm) {
                e.preventDefault();
                onScrollToForm();
              }
            }}
          >
            Ver revendas participantes
          </a>
        ) : null}
      </div>
    </header>
  );
}
