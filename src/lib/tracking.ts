export interface UtmParams {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  gclid: string;
  gbraid: string;
  wbraid: string;
  fbclid: string;
  landing_page: string;
  referrer: string;
}

export interface StoredUnlockState {
  unlocked: boolean;
  estado: string;
  unlockedAt: string;
}

export interface TrackingConfig {
  endpointDir?: string;
  cookieSigla?: string;
  cookiePrivacidade?: string;
  cookieDominio?: string;
  formId?: string;
  formName?: string;
  whatsappNumero?: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    __TRACKING_CONFIG__?: TrackingConfig;
  }
}

const UNLOCK_STORAGE_KEY = 'jetink_onde_comprar_unlock_v3';
const TRACKING_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
] as const;

export function getTrackingConfig(): TrackingConfig {
  if (typeof window !== 'undefined' && window.__TRACKING_CONFIG__) {
    return window.__TRACKING_CONFIG__;
  }
  return {
    endpointDir: 'jt',
    cookieSigla: 'jt',
    cookiePrivacidade: 'jetink_privacidade',
    cookieDominio: '.jetink.com.br',
    formId: 'onde_comprar',
    formName: 'Onde Comprar Necessaire CORES',
    whatsappNumero: '5521997152353',
  };
}

export function lerCookie(nome: string): string {
  if (typeof document === 'undefined') return '';
  const escaped = nome.replace(/[.$?*|{}()[\]\\/+^]/g, '\\$&');
  const m = document.cookie.match(new RegExp(`(?:^|; )${escaped}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : '';
}

function gravarCookie(nome: string, valor: string, dias: number): void {
  if (typeof document === 'undefined') return;
  const cfg = getTrackingConfig();
  const exp = new Date(Date.now() + dias * 864e5).toUTCString();
  const domain =
    cfg.cookieDominio && window.location.hostname.endsWith(cfg.cookieDominio.replace(/^\./, ''))
      ? `; domain=${cfg.cookieDominio}`
      : '';
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${nome}=${encodeURIComponent(valor)}; expires=${exp}; path=/${domain}; SameSite=Lax${secure}`;
}

export function lerOrigem(): Partial<UtmParams> {
  if (typeof window === 'undefined') return {};
  try {
    const cfg = getTrackingConfig();
    const cookieName = `${cfg.cookieSigla || 'jt'}_origem`;
    const v = lerCookie(cookieName);
    return v ? (JSON.parse(decodeURIComponent(escape(atob(v)))) as Partial<UtmParams>) : {};
  } catch {
    return {};
  }
}

export function capturarOrigem(): void {
  if (typeof window === 'undefined') return;
  try {
    const q = new URLSearchParams(window.location.search);
    const novos: Record<string, string> = {};
    TRACKING_PARAMS.forEach((p) => {
      const val = q.get(p);
      if (val) novos[p] = val.slice(0, 300);
    });
    const atual = lerOrigem();
    if (Object.keys(novos).length > 0 || !atual.landing_page) {
      const dados = {
        ...novos,
        landing_page: window.location.href.split('#')[0].slice(0, 500),
        referrer: (document.referrer || '').slice(0, 500),
        ts: new Date().toISOString(),
      };
      const cfg = getTrackingConfig();
      const cookieName = `${cfg.cookieSigla || 'jt'}_origem`;
      gravarCookie(cookieName, btoa(unescape(encodeURIComponent(JSON.stringify(dados)))), 90);
    }
  } catch {
    // Nunca quebra a página
  }
}

export function pushDataLayer(payload: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

export function clearStoredUnlock(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(UNLOCK_STORAGE_KEY);
    window.localStorage.removeItem('jetink_onde_comprar_unlock_v2');
    window.localStorage.removeItem('jetink_onde_comprar_unlock_v1');
  } catch {
    // Ignora
  }
}

export function formatBrazilPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length > 10) {
    return digits.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
  }
  if (digits.length > 6) {
    return digits.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
  }
  if (digits.length > 2) {
    return digits.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
  }
  if (digits.length > 0) {
    return `(${digits}`;
  }
  return '';
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidBrazilPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 11;
}

export function readStoredUnlock(): StoredUnlockState | null {
  if (typeof window === 'undefined') return null;
  try {
    // Remove legado que armazenava nome em localStorage
    window.localStorage.removeItem('jetink_onde_comprar_unlock_v2');
    window.localStorage.removeItem('jetink_onde_comprar_unlock_v1');

    const raw = window.localStorage.getItem(UNLOCK_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredUnlockState>;
    if (parsed.unlocked && typeof parsed.estado === 'string' && parsed.estado.length === 2) {
      return {
        unlocked: true,
        estado: parsed.estado.toUpperCase(),
        unlockedAt:
          typeof parsed.unlockedAt === 'string' ? parsed.unlockedAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveStoredUnlock(state: StoredUnlockState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(UNLOCK_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignora quota/modo privado
  }
}

function getAnunciosConsent(): 0 | 1 {
  const cfg = getTrackingConfig();
  const v = lerCookie(cfg.cookiePrivacidade || 'jetink_privacidade');
  return /anuncios=0/.test(v) ? 0 : 1;
}

function getGaClientId(): string {
  const ga = lerCookie('_ga');
  const parts = ga.split('.');
  return parts.length >= 4 ? `${parts[2]}.${parts[3]}` : '';
}

function splitName(fullName: string): { nome: string; sobrenome: string } {
  const parts = fullName.trim().split(/\s+/);
  return {
    nome: parts[0] || '',
    sobrenome: parts.slice(1).join(' '),
  };
}

export interface LeadFormInput {
  nome: string;
  email: string;
  telefone: string;
  estado: string;
  website?: string;
}

export async function enviarLead(input: LeadFormInput): Promise<{ lead_id: string; event_id: string }> {
  const cfg = getTrackingConfig();
  const formId = cfg.formId || 'onde_comprar';
  const formName = cfg.formName || 'Onde Comprar Necessaire CORES';
  const origem = lerOrigem();
  const anuncios = getAnunciosConsent();
  const telefoneDigits = input.telefone.replace(/\D/g, '');
  const { nome, sobrenome } = splitName(input.nome);

  const body: Record<string, unknown> = {
    form_id: formId,
    form_name: formName,
    nome_completo: input.nome.trim(),
    nome,
    sobrenome,
    email: input.email.trim(),
    telefone: telefoneDigits,
    estado: input.estado.trim().toUpperCase(),
    website: input.website || '',
    page_url: window.location.href.split('#')[0],
    landing_page: origem.landing_page || '',
    referrer: origem.referrer || document.referrer || '',
    origem_site: window.location.hostname,
    utm_source: origem.utm_source || '',
    utm_medium: origem.utm_medium || '',
    utm_campaign: origem.utm_campaign || '',
    utm_term: origem.utm_term || '',
    utm_content: origem.utm_content || '',
    gclid: origem.gclid || '',
    gbraid: origem.gbraid || '',
    wbraid: origem.wbraid || '',
    fbclid: origem.fbclid || '',
    fbp: anuncios ? lerCookie('_fbp') : '',
    fbc: anuncios ? lerCookie('_fbc') : '',
    external_id: anuncios ? lerCookie('_rt_eid') : '',
    ga_client_id: getGaClientId(),
    anuncios,
  };

  let leadId = '';
  try {
    const req: Promise<{ lead_id?: string }> = fetch('/api/lead/index.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      credentials: 'same-origin',
      keepalive: true,
    }).then((r) =>
      r.ok ? (r.json() as Promise<{ lead_id?: string }>) : Promise.resolve<{ lead_id?: string }>({})
    );

    const timeout = new Promise<{ lead_id?: string }>((resolve) =>
      setTimeout(() => resolve({}), 2500)
    );
    const res = await Promise.race([req, timeout]);
    if (res && typeof res.lead_id === 'string') {
      leadId = res.lead_id;
    }
  } catch {
    // Fallback silencioso: não trava a liberação das revendas
  }

  if (!leadId) {
    leadId = `local_${Date.now().toString(36)}`;
  }

  const eventId = `lead_${leadId}`;

  pushDataLayer({
    event: `lead_${formId}`,
    lead_id: leadId,
    event_id: eventId,
    form_id: formId,
    form_name: formName,
    nome_completo: input.nome.trim(),
    nome,
    sobrenome,
    email: input.email.trim(),
    telefone: telefoneDigits,
    estado: input.estado.trim().toUpperCase(),
    utm_source: origem.utm_source || '',
    utm_medium: origem.utm_medium || '',
    utm_campaign: origem.utm_campaign || '',
    utm_term: origem.utm_term || '',
    utm_content: origem.utm_content || '',
  });

  return { lead_id: leadId, event_id: eventId };
}

export function trackWhatsAppClick(cta: string, href: string): void {
  pushDataLayer({
    event: 'clique_whatsapp',
    cta,
    href,
  });
}
