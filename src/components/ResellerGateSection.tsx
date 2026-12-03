'use client';

import { useEffect, useRef, useState } from 'react';
import { BRAZIL_STATES } from '@/data/brazilStates';
import {
  buildJetinkFallbackWhatsAppUrl,
  buildResellerMapsUrl,
  buildResellerWhatsAppUrl,
  findResellersForState,
  JETINK_WHATSAPP_DISPLAY,
  loadResellersAfterUnlock,
  type Reseller,
  type ResellerSearchResult,
} from '@/lib/resellers';
import {
  dispatchLeadToCrm,
  formatBrazilPhone,
  isValidBrazilPhone,
  isValidEmail,
  readStoredUnlock,
  readUtmParams,
  saveStoredUnlock,
  trackLeadConversion,
  type UtmParams,
} from '@/lib/tracking';

interface ResellerGateSectionProps {
  preselectedUf?: string;
}

interface FormErrors {
  nome?: string;
  email?: string;
  telefone?: string;
  estado?: string;
  consentimento?: string;
}

const DEFAULT_PRIVACY_URL =
  process.env.NEXT_PUBLIC_PRIVACY_URL || 'https://jetink.com.br/politica-de-privacidade';

export function ResellerGateSection({ preselectedUf }: ResellerGateSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [privacyUrl, setPrivacyUrl] = useState(DEFAULT_PRIVACY_URL);

  // Estado do formulário (4 campos + consentimento LGPD)
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [estado, setEstado] = useState('');
  const [consentimento, setConsentimento] = useState(true);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  // UTMs capturadas em campos ocultos
  const [utms, setUtms] = useState<UtmParams>({
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_term: '',
    utm_content: '',
    regiao: '',
    referrer: 'direto',
  });

  // Estado de desbloqueio (lista só é carregada após desbloqueio)
  const [unlocked, setUnlocked] = useState(false);
  const [unlockedUf, setUnlockedUf] = useState('');
  const [unlockedName, setUnlockedName] = useState('');
  const [allResellers, setAllResellers] = useState<Reseller[]>([]);
  const [searchResult, setSearchResult] = useState<ResellerSearchResult | null>(null);
  const [loadingResellers, setLoadingResellers] = useState(false);
  const [changingState, setChangingState] = useState(false);

  // Inicialização no cliente: UTMs, Política de Privacidade e restauração de desbloqueio salvo
  useEffect(() => {
    setUtms(readUtmParams());

    if (typeof window !== 'undefined' && window.JETINK_PRIVACY_URL) {
      setPrivacyUrl(window.JETINK_PRIVACY_URL);
    }

    const stored = readStoredUnlock();
    if (stored?.unlocked && stored.estado) {
      setUnlocked(true);
      setUnlockedUf(stored.estado);
      setUnlockedName(stored.nome);
      setLoadingResellers(true);
      loadResellersAfterUnlock()
        .then((list) => {
          setAllResellers(list);
          setSearchResult(findResellersForState(list, stored.estado));
        })
        .finally(() => setLoadingResellers(false));
    }
  }, []);

  // Aplica UF pré-selecionada da URL (?uf=SP) se o visitante ainda não escolheu
  useEffect(() => {
    if (preselectedUf && !estado && !unlocked) {
      setEstado(preselectedUf);
    }
  }, [preselectedUf, estado, unlocked]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!nome.trim() || nome.trim().length < 2) {
      nextErrors.nome = 'Por favor, informe seu nome.';
    }

    if (!isValidEmail(email)) {
      nextErrors.email = 'Por favor, informe um e-mail válido.';
    }

    if (!isValidBrazilPhone(telefone)) {
      nextErrors.telefone = 'Informe seu WhatsApp com DDD (ex: (11) 99999-9999).';
    }

    if (!estado) {
      nextErrors.estado = 'Selecione o seu estado para liberar as revendas.';
    }

    if (!consentimento) {
      nextErrors.consentimento =
        'É necessário concordar com o contato e a Política de Privacidade.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    if (!validate()) return;

    setSubmitting(true);

    const payload = {
      nome: nome.trim(),
      email: email.trim(),
      telefone: telefone.trim(),
      estado,
      consentimento: true,
      origem_pagina: 'onde-comprar-necessaire-cores',
      submitted_at: new Date().toISOString(),
      ...utms,
    };

    // 1. Dispara eventos Meta Pixel (Lead) e GA4 (generate_lead)
    trackLeadConversion(payload);

    // 2. Envia lead para planilha / CRM da Jetink (assíncrono)
    void dispatchLeadToCrm(payload);

    // 3. Carrega a lista de revendas SOMENTE agora e libera na própria página
    setLoadingResellers(true);
    const resellers = await loadResellersAfterUnlock();
    const result = findResellersForState(resellers, estado);

    setAllResellers(resellers);
    setSearchResult(result);
    setUnlockedUf(estado);
    setUnlockedName(nome.trim());
    setUnlocked(true);
    setSubmitting(false);
    setLoadingResellers(false);

    // 4. Salva desbloqueio e estado no navegador para não precisar preencher de novo
    saveStoredUnlock({
      unlocked: true,
      estado,
      nome: nome.trim(),
      unlockedAt: payload.submitted_at,
    });

    // Mantém o visitante focado no topo da dobra 4 com a lista já visível
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleChangeState = async (newUf: string) => {
    if (!newUf) return;
    setUnlockedUf(newUf);
    setChangingState(false);

    let list = allResellers;
    if (list.length === 0) {
      setLoadingResellers(true);
      list = await loadResellersAfterUnlock();
      setAllResellers(list);
      setLoadingResellers(false);
    }

    setSearchResult(findResellersForState(list, newUf));
    saveStoredUnlock({
      unlocked: true,
      estado: newUf,
      nome: unlockedName,
      unlockedAt: new Date().toISOString(),
    });
  };

  return (
    <section id="dobra-form" ref={sectionRef} className="screen-section form-section">
      <div className="wrap">
        <div className="gate-shell">
          {!unlocked ? (
            /* ================= ANTES DO ENVIO: FORMULÁRIO + PREVIEW DESFOCADO ================= */
            <div className="gate-split-grid">
              {/* Coluna Esquerda: Formulário (4 campos exatos) */}
              <div className="gate-form-col">
                <div className="form-header">
                  <div className="subkicker">REVENDAS PARTICIPANTES</div>
                  <h2 className="form-main-title">
                    Descubra qual revenda participa da ação perto de você
                  </h2>
                  <p className="form-subtitle">
                    Preencha os dados abaixo e a lista de revendas participantes do seu estado é
                    liberada nesta mesma página.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate autoComplete="on">
                  {/* Campos ocultos de rastreamento UTM */}
                  <input type="hidden" name="utm_source" value={utms.utm_source} />
                  <input type="hidden" name="utm_medium" value={utms.utm_medium} />
                  <input type="hidden" name="utm_campaign" value={utms.utm_campaign} />
                  <input type="hidden" name="utm_term" value={utms.utm_term} />
                  <input type="hidden" name="utm_content" value={utms.utm_content} />
                  <input type="hidden" name="regiao" value={utms.regiao} />
                  <input type="hidden" name="referrer" value={utms.referrer} />

                  {/* Campo 1: Nome */}
                  <div className={`input-group${errors.nome ? ' has-error' : ''}`}>
                    <label htmlFor="campo-nome" className="form-label">
                      Nome <span className="req">*</span>
                    </label>
                    <input
                      id="campo-nome"
                      name="nome"
                      type="text"
                      className="form-control"
                      placeholder="Seu nome completo"
                      autoComplete="name"
                      required
                      value={nome}
                      onChange={(e) => {
                        setNome(e.target.value);
                        if (errors.nome) setErrors((prev) => ({ ...prev, nome: undefined }));
                      }}
                    />
                    {errors.nome ? <span className="field-error-msg">{errors.nome}</span> : null}
                  </div>

                  {/* Campo 2: E-mail */}
                  <div className={`input-group${errors.email ? ' has-error' : ''}`}>
                    <label htmlFor="campo-email" className="form-label">
                      E-mail <span className="req">*</span>
                    </label>
                    <input
                      id="campo-email"
                      name="email"
                      type="email"
                      className="form-control"
                      placeholder="voce@email.com.br"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                    />
                    {errors.email ? (
                      <span className="field-error-msg">{errors.email}</span>
                    ) : null}
                  </div>

                  {/* Campo 3: Telefone (WhatsApp, com DDD) */}
                  <div className={`input-group${errors.telefone ? ' has-error' : ''}`}>
                    <label htmlFor="campo-telefone" className="form-label">
                      Telefone (WhatsApp, com DDD) <span className="req">*</span>
                    </label>
                    <input
                      id="campo-telefone"
                      name="telefone"
                      type="tel"
                      inputMode="tel"
                      className="form-control"
                      placeholder="(00) 00000-0000"
                      maxLength={15}
                      autoComplete="tel"
                      required
                      value={telefone}
                      onChange={(e) => {
                        setTelefone(formatBrazilPhone(e.target.value));
                        if (errors.telefone) {
                          setErrors((prev) => ({ ...prev, telefone: undefined }));
                        }
                      }}
                    />
                    {errors.telefone ? (
                      <span className="field-error-msg">{errors.telefone}</span>
                    ) : null}
                  </div>

                  {/* Campo 4: Estado (27 estados) */}
                  <div className={`input-group${errors.estado ? ' has-error' : ''}`}>
                    <label htmlFor="campo-estado" className="form-label">
                      Estado <span className="req">*</span>
                    </label>
                    <select
                      id="campo-estado"
                      name="estado"
                      className="form-control"
                      required
                      value={estado}
                      onChange={(e) => {
                        setEstado(e.target.value);
                        if (errors.estado) setErrors((prev) => ({ ...prev, estado: undefined }));
                      }}
                    >
                      <option value="" disabled>
                        Selecione seu estado
                      </option>
                      {BRAZIL_STATES.map((st) => (
                        <option key={st.uf} value={st.uf}>
                          {st.name} ({st.uf})
                        </option>
                      ))}
                    </select>
                    {errors.estado ? (
                      <span className="field-error-msg">{errors.estado}</span>
                    ) : null}
                  </div>

                  {/* Consentimento LGPD */}
                  <div
                    className={`input-group checkbox-group${
                      errors.consentimento ? ' has-error' : ''
                    }`}
                  >
                    <label className="checkbox-label" htmlFor="campo-consentimento">
                      <input
                        id="campo-consentimento"
                        name="consentimento"
                        type="checkbox"
                        className="checkbox-input"
                        checked={consentimento}
                        onChange={(e) => {
                          setConsentimento(e.target.checked);
                          if (errors.consentimento) {
                            setErrors((prev) => ({ ...prev, consentimento: undefined }));
                          }
                        }}
                      />
                      <span className="custom-checkbox" aria-hidden="true" />
                      <span className="checkbox-text">
                        Concordo em receber contato da Jetink sobre esta ação e aceito a{' '}
                        <a href={privacyUrl} target="_blank" rel="noopener noreferrer">
                          Política de Privacidade
                        </a>
                        .
                      </span>
                    </label>
                    {errors.consentimento ? (
                      <span className="field-error-msg">{errors.consentimento}</span>
                    ) : null}
                  </div>

                  {/* Botão grande de maior contraste */}
                  <button
                    type="submit"
                    className="btn btn-primary btn-block"
                    disabled={submitting}
                  >
                    <span>
                      {submitting ? 'Liberando revendas...' : 'Liberar revendas do meu estado'}
                    </span>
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
                  </button>
                </form>
              </div>

              {/* Coluna Direita: Preview desfocado e bloqueado (nenhuma revenda real no DOM) */}
              <div className="locked-preview-panel">
                <div className="locked-preview-header" aria-hidden="true">
                  <div className="ghost-line title" style={{ width: '55%', marginBottom: 0 }} />
                  <div className="ghost-line" style={{ width: '22%', marginBottom: 0 }} />
                </div>

                <div className="locked-preview-list" aria-hidden="true">
                  {[0, 1, 2].map((idx) => (
                    <div key={idx} className="ghost-reseller-card">
                      <div className="ghost-line title" />
                      <div className="ghost-line city" />
                      <div className="ghost-actions">
                        <div className="ghost-pill wa" />
                        <div className="ghost-pill map" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="locked-overlay">
                  <div className="locked-overlay-card">
                    <div className="lock-icon-circle" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0110 0v4" />
                      </svg>
                    </div>
                    <div className="locked-overlay-badge">
                      <span>LISTA BLOQUEADA</span>
                    </div>
                    <p className="locked-overlay-text">
                      Revendas participantes de todo o Brasil. Preencha o formulário para ver as
                      do seu estado.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ================= DEPOIS DO ENVIO: LISTA LIBERADA NO LUGAR DO FORMULÁRIO ================= */
            <div className="unlocked-panel" aria-live="polite">
              <div className="unlocked-topbar">
                <div className="unlocked-heading-block">
                  <div className="unlocked-status-pill">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span>Lista liberada</span>
                  </div>

                  <h2 className="unlocked-title">
                    Pronto! Estas são as revendas participantes em{' '}
                    {searchResult?.stateName ?? unlockedUf}
                  </h2>

                  <p className="unlocked-subtitle">
                    Escolha a mais próxima de você e compre o kit de tintas Jetink completo —
                    Cyan, Magenta, Yellow e Black. A necessaire e as aulas são da ação,
                    exclusivas para compras em revenda participante.
                  </p>
                </div>

                {/* Link discreto: Trocar de estado */}
                <div className="state-switch-box">
                  {!changingState ? (
                    <button
                      type="button"
                      className="btn-link-discrete"
                      onClick={() => setChangingState(true)}
                    >
                      Trocar de estado
                    </button>
                  ) : (
                    <div className="inline-state-switcher">
                      <label htmlFor="trocar-estado-select" className="skip-link">
                        Selecionar outro estado
                      </label>
                      <select
                        id="trocar-estado-select"
                        className="form-control"
                        value={unlockedUf}
                        onChange={(e) => void handleChangeState(e.target.value)}
                      >
                        {BRAZIL_STATES.map((st) => (
                          <option key={st.uf} value={st.uf}>
                            {st.name} ({st.uf})
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="btn-link-discrete"
                        onClick={() => setChangingState(false)}
                      >
                        Fechar
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {loadingResellers ? (
                <p className="unlocked-subtitle">Carregando revendas participantes...</p>
              ) : searchResult && searchResult.kind === 'none' ? (
                /* Fallback 2: Nenhuma revenda no estado nem em estados vizinhos */
                <div className="empty-resellers-box">
                  <p className="empty-resellers-text">
                    Ainda não há revenda participante em {searchResult.stateName}. Fale com a
                    gente e indicamos a revenda participante mais próxima. Chame no WhatsApp:{' '}
                    <strong>{JETINK_WHATSAPP_DISPLAY}</strong>.
                  </p>
                  <a
                    href={buildJetinkFallbackWhatsAppUrl(searchResult.stateName)}
                    className="btn btn-whatsapp"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                    </svg>
                    <span>Falar no WhatsApp: {JETINK_WHATSAPP_DISPLAY}</span>
                  </a>
                </div>
              ) : searchResult ? (
                <>
                  {/* Fallback 1: Estado sem revenda -> exibe aviso e estados vizinhos */}
                  {searchResult.kind === 'neighbors' ? (
                    <div className="neighbor-notice" role="status">
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                      </svg>
                      <span>
                        Ainda não há revenda participante em {searchResult.stateName}. Estas são
                        as mais próximas de você:
                      </span>
                    </div>
                  ) : null}

                  <div className="resellers-grid">
                    {searchResult.items.map((revenda) => (
                      <article key={revenda.id} className="reseller-card">
                        <div className="reseller-meta">
                          <h3 className="reseller-name">{revenda.nome}</h3>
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
                        </div>

                        <div className="reseller-actions">
                          <a
                            href={buildResellerWhatsAppUrl(revenda)}
                            className="btn btn-whatsapp"
                            target="_blank"
                            rel="noopener noreferrer"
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
                </>
              ) : null}
            </div>
          )}
        </div>

        {/* ================= PERGUNTAS RÁPIDAS (ABAIXO DO FORMULÁRIO, RECOLHIDAS) ================= */}
        <div className="faq-accordion-wrap" aria-label="Perguntas rápidas">
          <details className="faq-quick-item">
            <summary className="faq-summary">
              <span>Posso comprar em qualquer loja?</span>
              <span className="faq-arrow-icon" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            </summary>
            <div className="faq-body">
              <p>
                A ação vale somente para compras em revendas participantes, listadas nesta página
                depois do formulário.
              </p>
            </div>
          </details>

          <details className="faq-quick-item">
            <summary className="faq-summary">
              <span>O que eu recebo?</span>
              <span className="faq-arrow-icon" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            </summary>
            <div className="faq-body">
              <p>
                A necessaire personalizada e o acesso às aulas gravadas sobre como fazer o
                produto, a arte para a primeira confecção e o direcionamento de precificação.
              </p>
            </div>
          </details>

          <details className="faq-quick-item">
            <summary className="faq-summary">
              <span>Até quando a ação vale?</span>
              <span className="faq-arrow-icon" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            </summary>
            <div className="faq-body">
              <p>Enquanto durarem os estoques.</p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
