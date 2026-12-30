'use client';

import { useEffect, useMemo, useState } from 'react';
import { BRAZIL_STATES, getStateByUf } from '@/data/brazilStates';
import {
  buildJetinkFallbackWhatsAppUrl,
  buildResellerMapsUrl,
  buildResellerWhatsAppUrl,
  findResellersForState,
  JETINK_WHATSAPP_DISPLAY,
  loadResellersAfterUnlock,
  type Reseller,
} from '@/lib/resellers';
import { trackWhatsAppClick } from '@/lib/tracking';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export function DirectResellersPage() {
  const [allResellers, setAllResellers] = useState<Reseller[]>([]);
  const [selectedUf, setSelectedUf] = useState<string>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ufParam = (params.get('uf') || params.get('estado') || '').trim().toUpperCase();
    if (ufParam && getStateByUf(ufParam)) {
      setSelectedUf(ufParam);
    }

    loadResellersAfterUnlock()
      .then((list) => setAllResellers(list))
      .finally(() => setLoading(false));
  }, []);

  const searchResult = useMemo(() => {
    if (selectedUf === 'ALL') return null;
    return findResellersForState(allResellers, selectedUf);
  }, [allResellers, selectedUf]);

  const displayedItems = searchResult ? searchResult.items : allResellers;

  const headingText = useMemo(() => {
    if (selectedUf === 'ALL') {
      return 'Revendas participantes da ação Necessaire C.O.R.E.S Jetink';
    }
    if (!searchResult) return '';
    if (searchResult.kind === 'neighbors') {
      return `Ainda não há revenda participante em ${searchResult.stateName}. Estas são as mais próximas de você:`;
    }
    if (searchResult.kind === 'none') {
      return `Ainda não há revenda participante em ${searchResult.stateName}.`;
    }
    return `Revendas participantes em ${searchResult.stateName}`;
  }, [selectedUf, searchResult]);

  return (
    <>
      <SiteHeader showCta={false} brandHref="#lista-revendas" />

      <main id="lista-revendas">
        <section className="screen-section gate-section" style={{ paddingTop: 'clamp(40px, 6vw, 72px)' }}>
          <div className="wrap">
            <div className="gate-card">
              <div className="unlocked-panel" aria-live="polite">
                <div className="unlocked-topbar">
                  <div className="unlocked-heading-block">
                    <div className="badge-pill" style={{ marginBottom: '14px' }}>
                      <span className="badge-cmyk-dots" aria-hidden="true">
                        <span className="dot-c" />
                        <span className="dot-m" />
                        <span className="dot-y" />
                      </span>
                      <span className="badge-text">ACESSO DIRETO ÀS REVENDAS</span>
                    </div>

                    <h1 className="unlocked-title">{headingText}</h1>

                    {searchResult?.kind !== 'none' ? (
                      <p className="unlocked-subtitle">
                        Escolha a revenda mais próxima de você e compre o kit de tintas Jetink
                        completo — Cyan, Magenta, Yellow e Black. A necessaire e as aulas são da
                        ação, exclusivas para compras em revenda participante.
                      </p>
                    ) : null}
                  </div>

                  <div className="state-switch-box">
                    <div className="inline-state-switcher">
                      <label htmlFor="filtro-estado-direto" className="skip-link">
                        Filtrar por estado
                      </label>
                      <select
                        id="filtro-estado-direto"
                        className="form-control"
                        value={selectedUf}
                        onChange={(e) => setSelectedUf(e.target.value)}
                      >
                        <option value="ALL">Todos os estados ({allResellers.length})</option>
                        {BRAZIL_STATES.map((st) => (
                          <option key={st.uf} value={st.uf}>
                            {st.name} ({st.uf})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {loading ? (
                  <p className="unlocked-subtitle">Carregando revendas participantes...</p>
                ) : searchResult && searchResult.kind === 'none' ? (
                  <div className="empty-resellers-box">
                    <p className="empty-resellers-text">
                      Fale com a gente e indicamos a revenda participante mais próxima. Chame no
                      WhatsApp: <strong>{JETINK_WHATSAPP_DISPLAY}</strong>.
                    </p>
                    <a
                      href={buildJetinkFallbackWhatsAppUrl(searchResult.stateName)}
                      className="btn btn-whatsapp"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick(
                          'direto_fallback_sem_revenda',
                          buildJetinkFallbackWhatsAppUrl(searchResult.stateName)
                        )
                      }
                    >
                      <span>Falar no WhatsApp: {JETINK_WHATSAPP_DISPLAY}</span>
                    </a>
                  </div>
                ) : (
                  <div className="resellers-grid">
                    {displayedItems.map((revenda) => (
                      <article key={revenda.id} className="reseller-card">
                        <div className="reseller-meta">
                          {revenda.imagem ? (
                            <div className="reseller-logo-wrap">
                              <img
                                src={revenda.imagem}
                                alt={`Logo ${revenda.nome}`}
                                className="reseller-logo-img"
                                loading="lazy"
                              />
                            </div>
                          ) : null}
                          <h2 className="reseller-name">{revenda.nome}</h2>
                          <span className="reseller-location">
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              aria-hidden="true"
                            >
                              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>
                            <span>
                              {revenda.cidade}/{revenda.uf}
                            </span>
                          </span>
                          {revenda.endereco ? (
                            <p className="reseller-address">{revenda.endereco}</p>
                          ) : null}
                        </div>

                        <div className="reseller-actions">
                          <a
                            href={buildResellerWhatsAppUrl(revenda)}
                            className="btn btn-whatsapp"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                              trackWhatsAppClick(
                                `direto_card_revenda_${revenda.id}`,
                                buildResellerWhatsAppUrl(revenda)
                              )
                            }
                          >
                            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                            </svg>
                            <span>Falar no WhatsApp</span>
                          </a>

                          <a
                            href={buildResellerMapsUrl(revenda)}
                            className="btn btn-map"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              aria-hidden="true"
                            >
                              <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
                              <line x1="8" y1="2" x2="8" y2="18" />
                              <line x1="16" y1="6" x2="16" y2="22" />
                            </svg>
                            <span>Ver no mapa</span>
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
