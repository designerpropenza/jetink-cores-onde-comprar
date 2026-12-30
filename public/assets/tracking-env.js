/**
 * Configurações públicas de rastreamento (skill trackeamento-gtm).
 * Em CI/CD (GitHub Actions), este arquivo é sobrescrito em out/assets/tracking-env.js
 * por scripts/generate-tracking-config.cjs a partir das Variables do Environment.
 */
window.__TRACKING_CONFIG__ = {
  endpointDir: 'jt',
  cookieSigla: 'jt',
  cookiePrivacidade: 'jetink_privacidade',
  cookieDominio: '.jetink.com.br',
  formId: 'onde_comprar',
  formName: 'Onde Comprar Necessaire CORES',
  whatsappNumero: '5521997152353'
};
