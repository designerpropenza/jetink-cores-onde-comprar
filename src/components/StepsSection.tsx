'use client';

interface StepsSectionProps {
  onScrollToForm: () => void;
}

export function StepsSection({ onScrollToForm }: StepsSectionProps) {
  return (
    <section id="como-participar" className="screen-section steps-section">
      <div className="wrap">
        <div className="section-head text-center" data-reveal="up">
          <h2 className="section-title">Como participar: 3 passos</h2>
        </div>

        <div className="steps-row">
          {/* Passo 1 */}
          <article className="step-col" data-step="1" data-reveal="up" data-delay="0">
            <div className="step-header">
              <div className="step-num-bubble">
                <span className="num-text">01</span>
                <span className="num-accent-ring c" aria-hidden="true" />
              </div>
              <div className="step-icon-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
            </div>
            <h3 className="step-title">Passo 1 — Descubra a revenda.</h3>
            <p className="step-desc">
              Preencha o formulário com seu estado e veja as revendas participantes perto de
              você.
            </p>
          </article>

          <div className="step-divider" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          {/* Passo 2 */}
          <article className="step-col" data-step="2" data-reveal="up" data-delay="1">
            <div className="step-header">
              <div className="step-num-bubble">
                <span className="num-text">02</span>
                <span className="num-accent-ring m" aria-hidden="true" />
              </div>
              <div className="step-icon-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
              </div>
            </div>
            <h3 className="step-title">Passo 2 — Compre o kit de tintas Jetink.</h3>
            <p className="step-desc">
              Compre as quatro cores — Cyan, Magenta, Yellow e Black — em uma revenda
              participante.
            </p>
          </article>

          <div className="step-divider" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          {/* Passo 3 */}
          <article className="step-col" data-step="3" data-reveal="up" data-delay="2">
            <div className="step-header">
              <div className="step-num-bubble">
                <span className="num-text">03</span>
                <span className="num-accent-ring y" aria-hidden="true" />
              </div>
              <div className="step-icon-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 12 20 22 4 22 4 12" />
                  <rect x="2" y="7" width="20" height="5" />
                  <line x1="12" y1="22" x2="12" y2="7" />
                  <path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z" />
                  <path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z" />
                </svg>
              </div>
            </div>
            <h3 className="step-title">Passo 3 — Receba a necessaire e libere as aulas.</h3>
            <p className="step-desc">
              Na hora da compra, você já leva a necessaire e o acesso às aulas gravadas junto.
            </p>
          </article>
        </div>

        {/* Aviso em destaque */}
        <div className="alert-banner" role="note" data-reveal="up" data-delay="1">
          <div className="alert-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
          </div>
          <p className="alert-text">
            A ação vale somente para compras feitas em revendas participantes, enquanto durarem
            os estoques.
          </p>
        </div>

        <div className="steps-cta">
          <a
            href="#dobra-form"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              onScrollToForm();
            }}
          >
            <span>Quero ver as revendas</span>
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
    </section>
  );
}
