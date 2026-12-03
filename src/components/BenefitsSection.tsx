'use client';

import { useState } from 'react';

interface BenefitsSectionProps {
  onScrollToForm: () => void;
}

export function BenefitsSection({ onScrollToForm }: BenefitsSectionProps) {
  const [videoPlaying, setVideoPlaying] = useState(false);

  return (
    <section id="o-que-voce-leva" className="screen-section cards-section">
      <div className="wrap">
        <div className="section-head text-center">
          <div className="subkicker">O QUE VOCÊ LEVA</div>
          <h2 className="section-title">
            Tinta para imprimir, produto para vender e aula para fazer acontecer
          </h2>
        </div>

        <div className="dobra2-main-grid">
          {/* 3 Cards Visuais Empilhados */}
          <div className="cards-stack-col">
            {/* Card 1: Kit de tintas Jetink */}
            <article className="feature-card">
              <div className="card-stacked-split">
                <div className="card-thumb-wrap">
                  <img
                    src="/assets/tintas-jetink.png"
                    alt="Kit de 4 tintas Jetink: Cyan, Magenta, Yellow e Black"
                    className="card-photo contain-photo"
                    width={180}
                    height={180}
                    loading="lazy"
                  />
                </div>
                <div className="card-body">
                  <div className="card-top-row">
                    <h3 className="card-title">Kit de tintas Jetink</h3>
                    <span className="card-num">01</span>
                  </div>
                  <p className="card-desc">Cyan, Magenta, Yellow e Black.</p>
                  <div className="ink-swatches-bar" aria-hidden="true">
                    <span className="swatch c">Cyan</span>
                    <span className="swatch m">Magenta</span>
                    <span className="swatch y">Yellow</span>
                    <span className="swatch k">Black</span>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 2: Necessaire C.O.R.E.S Jetink */}
            <article className="feature-card highlight-card">
              <div className="card-badge">EDIÇÃO ESPECIAL</div>
              <div className="card-stacked-split">
                <div className="card-thumb-wrap">
                  <img
                    src="/assets/necessaire-cores-vazia.png"
                    alt="Necessaire C.O.R.E.S Jetink com costura criativa e sublimação"
                    className="card-photo contain-photo"
                    width={180}
                    height={180}
                    loading="lazy"
                  />
                </div>
                <div className="card-body">
                  <div className="card-top-row">
                    <h3 className="card-title">Necessaire C.O.R.E.S Jetink</h3>
                    <span className="card-num">02</span>
                  </div>
                  <p className="card-desc">
                    Produzida sob encomenda, com alto valor percebido e diferente do que o
                    mercado oferece. Costura criativa + sublimação.
                  </p>
                </div>
              </div>
            </article>

            {/* Card 3: Aulas gravadas */}
            <article className="feature-card">
              <div className="card-stacked-split">
                <div className="card-thumb-wrap">
                  <img
                    src="/assets/aula-gravada.jpg"
                    alt="Aulas gravadas Jetink com passo a passo de produção e precificação"
                    className="card-photo"
                    width={180}
                    height={180}
                    loading="lazy"
                  />
                </div>
                <div className="card-body">
                  <div className="card-top-row">
                    <h3 className="card-title">Aulas gravadas</h3>
                    <span className="card-num">03</span>
                  </div>
                  <p className="card-desc">
                    Como fazer o produto · A arte para a sua primeira confecção ·
                    Direcionamento de precificação.
                  </p>
                </div>
              </div>
            </article>
          </div>

          {/* Coluna lateral: Vídeo demonstração da ação (YouTube Shorts facade) */}
          <div className="shorts-sidebar-col">
            <div className="video-embed-card">
              <div className="shorts-badge">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
                </svg>
                <span>Vídeo da Ação</span>
              </div>

              <div className="video-container">
                {videoPlaying ? (
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/D4nRhC1eVAg?autoplay=1&rel=0&modestbranding=1&playsinline=1"
                    title="Demonstração da Necessaire C.O.R.E.S Jetink"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    className="shorts-facade"
                    onClick={() => setVideoPlaying(true)}
                    aria-label="Assistir demonstração da Necessaire C.O.R.E.S Jetink"
                  >
                    <img
                      src="https://i.ytimg.com/vi/D4nRhC1eVAg/maxresdefault.jpg"
                      alt="Demonstração Necessaire C.O.R.E.S Jetink"
                      className="shorts-thumb"
                      loading="lazy"
                    />
                    <span className="shorts-play-overlay">
                      <span className="shorts-play-btn" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                      <span className="shorts-play-text">Assistir Vídeo</span>
                    </span>
                  </button>
                )}
              </div>

              <div className="video-caption-link">
                <a
                  href="https://www.youtube.com/shorts/D4nRhC1eVAg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Abrir no YouTube</span>
                  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="dobra2-bottom-block">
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
