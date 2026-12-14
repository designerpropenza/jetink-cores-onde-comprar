'use client';

interface BenefitsSectionProps {
  onScrollToForm: () => void;
}

export function BenefitsSection({ onScrollToForm }: BenefitsSectionProps) {
  return (
    <section id="o-que-voce-leva" className="screen-section cards-section">
      <div className="wrap">
        <div className="section-head text-center" data-reveal="up">
          <h2 className="section-title">
            Tinta para imprimir, produto para vender e aula para fazer acontecer
          </h2>
        </div>

        {/* 3 Cards Visuais Grandes (sem vídeo) */}
        <div className="benefits-grid-3">
          {/* Card 1: Kit de tintas Jetink */}
          <article className="feature-card benefit-card-v" data-reveal="up" data-delay="0">
            <div className="benefit-card-media">
              <img
                src="/assets/tintas-jetink.png"
                alt="Kit de tintas Jetink: Cyan, Magenta, Yellow e Black"
                className="card-photo contain-photo"
                width={320}
                height={240}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="benefit-card-body">
              <div className="card-top-row">
                <h3 className="card-title">Kit de tintas Jetink</h3>
                <span className="card-num" aria-hidden="true">01</span>
              </div>
              <p className="card-desc">Cyan, Magenta, Yellow e Black.</p>
              <div className="cmyk-dots-inline" aria-hidden="true">
                <span className="dot-c" />
                <span className="dot-m" />
                <span className="dot-y" />
                <span className="dot-k" />
              </div>
            </div>
          </article>

          {/* Card 2: Necessaire C.O.R.E.S Jetink */}
          <article className="feature-card benefit-card-v highlight-card" data-reveal="up" data-delay="1">
            <div className="benefit-card-media">
              <img
                src="/assets/necessaire-cores-vazia.png"
                alt="Necessaire C.O.R.E.S Jetink"
                className="card-photo contain-photo"
                width={320}
                height={240}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="benefit-card-body">
              <div className="card-top-row">
                <h3 className="card-title">Necessaire C.O.R.E.S Jetink</h3>
                <span className="card-num" aria-hidden="true">02</span>
              </div>
              <p className="card-desc">
                Produzida sob encomenda, com alto valor percebido e diferente do que o mercado
                oferece. Costura criativa + sublimação.
              </p>
            </div>
          </article>

          {/* Card 3: Aulas gravadas */}
          <article className="feature-card benefit-card-v" data-reveal="up" data-delay="2">
            <div className="benefit-card-media">
              <img
                src="/assets/aula-gravada.jpg"
                alt="Aulas gravadas Jetink"
                className="card-photo"
                width={320}
                height={240}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="benefit-card-body">
              <div className="card-top-row">
                <h3 className="card-title">Aulas gravadas</h3>
                <span className="card-num" aria-hidden="true">03</span>
              </div>
              <p className="card-desc">
                Como fazer o produto · O gabarito da arte para a sua primeira confecção ·
                Direcionamento de precificação.
              </p>
            </div>
          </article>
        </div>

        <div className="dobra2-bottom-block" data-reveal="up" data-delay="1">
          <div className="closing-banner">
            <p className="closing-phrase">
              Para quem já vende personalizados e para quem está começando agora: você vê o
              produto de perto, aprende a produzir e já sai com um item novo para oferecer.
            </p>
          </div>

          <div className="cards-cta">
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
          </div>
        </div>
      </div>
    </section>
  );
}
