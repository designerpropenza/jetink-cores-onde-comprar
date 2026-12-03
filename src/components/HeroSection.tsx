'use client';

interface HeroSectionProps {
  badgeText: string;
  onScrollToForm: () => void;
}

export function HeroSection({ badgeText, onScrollToForm }: HeroSectionProps) {
  return (
    <section id="hero" className="screen-section hero-section">
      <div className="wrap hero-grid">
        {/* Coluna de Copy */}
        <div className="hero-copy hero-enter">
          <div className="badge-pill">
            <span className="badge-cmyk-dots" aria-hidden="true">
              <span className="dot-c" />
              <span className="dot-m" />
              <span className="dot-y" />
            </span>
            <span className="badge-text">{badgeText}</span>
          </div>

          <h1 className="hero-title">
            Comprou tinta Jetink,{' '}
            <span className="hero-title-accent">ganhou um produto novo pra vender</span>
          </h1>

          <p className="hero-lead">
            Na compra do kit de tintas Jetink em uma revenda participante, você leva a
            Necessaire C.O.R.E.S Jetink e libera aulas gravadas para produzir, criar a arte e
            precificar a sua primeira peça.
          </p>

          <div className="hero-actions">
            <a
              href="#dobra-form"
              className="btn btn-primary"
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

            <p className="microcopy">
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Preencha o formulário e libere as revendas do seu estado.</span>
            </p>
          </div>
        </div>

        {/* Coluna Visual: Necessaire com os 4 frascos + Taissa Ayala */}
        <div className="hero-visual hero-enter-visual">
          <div className="hero-combo-stage">
            <div className="stage-frame">
              <img
                src="/assets/necessaire-cores-kit.png"
                alt="Necessaire C.O.R.E.S Jetink com os quatro frascos de tinta Cyan, Magenta, Yellow e Deep Black"
                className="hero-img"
                width={540}
                height={540}
                loading="eager"
              />
              <div className="stage-overlay-tag">
                <div className="cmyk-quad" aria-hidden="true">
                  <span className="q-c" />
                  <span className="q-m" />
                  <span className="q-y" />
                  <span className="q-k" />
                </div>
                <span>Kit CMYK + Necessaire + Aulas</span>
              </div>
            </div>

            <div className="taissa-hero-wrap" aria-hidden="true">
              <img
                src="/assets/taissa-hero.png"
                alt=""
                className="taissa-hero-img"
                width={465}
                height={620}
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
