export interface UtmParams {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  regiao: string;
  referrer: string;
}

export interface LeadSubmissionPayload extends UtmParams {
  nome: string;
  email: string;
  telefone: string;
  estado: string;
  consentimento: boolean;
  origem_pagina: string;
  submitted_at: string;
}

export interface StoredUnlockState {
  unlocked: boolean;
  estado: string;
  nome: string;
  unlockedAt: string;
}

const UNLOCK_STORAGE_KEY = 'jetink_onde_comprar_unlock_v2';

export function clearStoredUnlock(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(UNLOCK_STORAGE_KEY);
    window.localStorage.removeItem('jetink_onde_comprar_unlock_v1');
  } catch {
    // Ignora
  }
}

export function readUtmParams(): UtmParams {
  if (typeof window === 'undefined') {
    return {
      utm_source: '',
      utm_medium: '',
      utm_campaign: '',
      utm_term: '',
      utm_content: '',
      regiao: '',
      referrer: 'direto',
    };
  }

  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') ?? '',
    utm_medium: params.get('utm_medium') ?? '',
    utm_campaign: params.get('utm_campaign') ?? '',
    utm_term: params.get('utm_term') ?? '',
    utm_content: params.get('utm_content') ?? '',
    regiao: params.get('regiao') ?? params.get('uf') ?? '',
    referrer: document.referrer || 'direto',
  };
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
    const raw = window.localStorage.getItem(UNLOCK_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredUnlockState>;
    if (parsed.unlocked && typeof parsed.estado === 'string' && parsed.estado.length === 2) {
      return {
        unlocked: true,
        estado: parsed.estado.toUpperCase(),
        nome: typeof parsed.nome === 'string' ? parsed.nome : '',
        unlockedAt: typeof parsed.unlockedAt === 'string' ? parsed.unlockedAt : new Date().toISOString(),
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

export function trackLeadConversion(payload: LeadSubmissionPayload): void {
  if (typeof window === 'undefined') return;

  // Meta Pixel: evento padrão Lead
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', {
      content_name: 'Onde Comprar - Necessaire C.O.R.E.S Jetink',
      content_category: 'Revendas Participantes',
      region: payload.estado,
      utm_source: payload.utm_source || undefined,
      utm_campaign: payload.utm_campaign || undefined,
    });
  }

  // Google Analytics 4: evento padrão generate_lead
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', {
      event_category: 'Onde Comprar',
      event_label: 'Necessaire C.O.R.E.S Jetink',
      lead_state: payload.estado,
      utm_source: payload.utm_source || '(direct)',
      utm_medium: payload.utm_medium || '(none)',
      utm_campaign: payload.utm_campaign || '(not set)',
    });
  }
}

export async function dispatchLeadToCrm(payload: LeadSubmissionPayload): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  const webhookUrl =
    window.JETINK_WEBHOOK_URL || process.env.NEXT_PUBLIC_WEBHOOK_URL || '';

  if (!webhookUrl) {
    return false;
  }

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    return true;
  } catch {
    return false;
  }
}
