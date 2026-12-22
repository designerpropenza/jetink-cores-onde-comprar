import { getStateByUf, getStateDistanceKm } from '@/data/brazilStates';

export interface Reseller {
  id: string;
  nome: string;
  cidade: string;
  uf: string;
  endereco?: string;
  imagem?: string;
  whatsapp: string;
  mapaUrl?: string;
}

export type ResellerMatchKind = 'exact' | 'neighbors' | 'none';

export interface ResellerSearchResult {
  kind: ResellerMatchKind;
  uf: string;
  stateName: string;
  items: Reseller[];
}

export const JETINK_WHATSAPP_NUMBER = '5521997152353';
export const JETINK_WHATSAPP_DISPLAY = '(21) 99715-2353';

declare global {
  interface Window {
    JETINK_REVENDAS_CSV_URL?: string;
    JETINK_WEBHOOK_URL?: string;
    JETINK_PRIVACY_URL?: string;
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

let cachedResellers: Reseller[] | null = null;

function normalizePhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  return digits.startsWith('55') && digits.length >= 12 ? digits : `55${digits}`;
}

/**
 * Parser CSV compatível com planilhas publicadas do Google Sheets
 * Colunas esperadas (case-insensitive): nome, cidade, uf, whatsapp, mapa_url (opcional)
 */
function parseResellersCsv(csvText: string): Reseller[] {
  const lines = csvText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) return [];

  const splitCsvLine = (line: string): string[] => {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    result.push(current.trim());
    return result;
  };

  const headers = splitCsvLine(lines[0]).map((h) =>
    h
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9_]/g, '')
  );

  const idxNome = headers.findIndex((h) => h === 'nome' || h === 'revenda');
  const idxCidade = headers.findIndex((h) => h === 'cidade');
  const idxUf = headers.findIndex((h) => h === 'uf' || h === 'estado');
  const idxWhats = headers.findIndex((h) => h === 'whatsapp' || h === 'telefone');
  const idxEndereco = headers.findIndex((h) => h === 'endereco' || h === 'logradouro');
  const idxImagem = headers.findIndex((h) => h === 'imagem' || h === 'logo' || h === 'foto');
  const idxMapa = headers.findIndex((h) => h === 'mapa_url' || h === 'mapa' || h === 'maps');

  if (idxNome === -1 || idxCidade === -1 || idxUf === -1) return [];

  const parsed: Reseller[] = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cols = splitCsvLine(lines[i]);
    const nome = cols[idxNome]?.trim();
    const cidade = cols[idxCidade]?.trim();
    const uf = cols[idxUf]?.trim().toUpperCase();
    const whatsapp = idxWhats >= 0 ? cols[idxWhats]?.trim() ?? '' : '';
    const endereco = idxEndereco >= 0 ? cols[idxEndereco]?.trim() : undefined;
    const imagem = idxImagem >= 0 ? cols[idxImagem]?.trim() : undefined;
    const mapaUrl = idxMapa >= 0 ? cols[idxMapa]?.trim() : undefined;

    if (!nome || !cidade || !uf) continue;
    parsed.push({
      id: `${uf}-${i}-${nome.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12)}`,
      nome,
      cidade,
      uf,
      endereco: endereco || undefined,
      imagem: imagem || undefined,
      whatsapp,
      mapaUrl: mapaUrl || undefined,
    });
  }

  return parsed;
}

/**
 * Carrega a lista de revendas SOMENTE sob demanda (após envio do formulário).
 * Prioridade:
 *  1. Planilha Google Sheets publicada como CSV (NEXT_PUBLIC_REVENDAS_CSV_URL ou window.JETINK_REVENDAS_CSV_URL)
 *  2. Arquivo JSON estático em /data/revendas.json (atualizável sem mexer no design)
 */
export async function loadResellersAfterUnlock(): Promise<Reseller[]> {
  if (cachedResellers) {
    return cachedResellers;
  }

  const csvUrl =
    (typeof window !== 'undefined' && window.JETINK_REVENDAS_CSV_URL) ||
    process.env.NEXT_PUBLIC_REVENDAS_CSV_URL ||
    '';

  if (csvUrl) {
    try {
      const resp = await fetch(csvUrl, { cache: 'no-store' });
      if (resp.ok) {
        const text = await resp.text();
        const fromCsv = parseResellersCsv(text);
        if (fromCsv.length > 0) {
          cachedResellers = fromCsv;
          return fromCsv;
        }
      }
    } catch {
      // Fallback silencioso para o JSON local
    }
  }

  try {
    const resp = await fetch('/data/revendas.json', { cache: 'no-store' });
    if (resp.ok) {
      const data = (await resp.json()) as { revendas?: Reseller[] } | Reseller[];
      const list = Array.isArray(data) ? data : data.revendas ?? [];
      cachedResellers = list.map((item, index) => ({
        ...item,
        id: item.id || `${item.uf}-${index}`,
        uf: item.uf.trim().toUpperCase(),
      }));
      return cachedResellers;
    }
  } catch {
    return [];
  }

  return [];
}

export function findResellersForState(
  allResellers: Reseller[],
  ufRaw: string
): ResellerSearchResult {
  const uf = ufRaw.trim().toUpperCase();
  const stateInfo = getStateByUf(uf);
  const stateName = stateInfo?.name ?? uf;

  // 1. Revendas no próprio estado escolhido
  const exactMatches = allResellers.filter((r) => r.uf === uf);
  if (exactMatches.length > 0) {
    return {
      kind: 'exact',
      uf,
      stateName,
      items: exactMatches,
    };
  }

  // 2. Sem revenda no estado: prioriza estados vizinhos (fronteira direta), ordenados por proximidade
  const neighborUfs = [...(stateInfo?.neighbors ?? [])].sort(
    (a, b) => getStateDistanceKm(uf, a) - getStateDistanceKm(uf, b)
  );
  if (neighborUfs.length > 0) {
    const neighborMatches = neighborUfs.flatMap((nUf) =>
      allResellers.filter((r) => r.uf === nUf)
    );

    if (neighborMatches.length > 0) {
      return {
        kind: 'neighbors',
        uf,
        stateName,
        items: neighborMatches,
      };
    }
  }

  // 3. Sem revenda nos estados vizinhos: busca automaticamente o(s) estado(s) mais próximo(s) disponível(is)
  const availableUfs = Array.from(new Set(allResellers.map((r) => r.uf)));
  if (availableUfs.length > 0) {
    const rankedUfs = availableUfs
      .map((candidateUf) => ({
        uf: candidateUf,
        dist: getStateDistanceKm(uf, candidateUf),
      }))
      .sort((a, b) => a.dist - b.dist);

    const minDist = rankedUfs[0].dist;
    // Inclui o estado mais próximo disponível (e eventual segundo estado em distância equivalente, até +15%)
    const closestUfs = rankedUfs
      .filter((entry, idx) => idx === 0 || entry.dist <= minDist * 1.15)
      .map((entry) => entry.uf);

    const closestMatches = closestUfs.flatMap((cUf) =>
      allResellers.filter((r) => r.uf === cUf)
    );

    if (closestMatches.length > 0) {
      return {
        kind: 'neighbors',
        uf,
        stateName,
        items: closestMatches,
      };
    }
  }

  // 4. Fallback caso a base inteira esteja vazia
  return {
    kind: 'none',
    uf,
    stateName,
    items: [],
  };
}

export function buildResellerWhatsAppUrl(reseller: Reseller): string {
  const digits = normalizePhoneDigits(reseller.whatsapp);
  const target = digits || JETINK_WHATSAPP_NUMBER;
  const message = `Olá! Vi a ${reseller.nome} na página oficial da ação Necessaire C.O.R.E.S Jetink e gostaria de consultar o kit de tintas Jetink (CMYK) participante.`;
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}

export function buildResellerMapsUrl(reseller: Reseller): string {
  if (reseller.mapaUrl && reseller.mapaUrl.startsWith('http')) {
    return reseller.mapaUrl;
  }
  const query = reseller.endereco
    ? `${reseller.nome}, ${reseller.endereco}`
    : `${reseller.nome}, ${reseller.cidade} - ${reseller.uf}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildJetinkFallbackWhatsAppUrl(stateName?: string): string {
  const regionPart = stateName ? ` em ${stateName}` : '';
  const message = `Olá! Quero comprar o kit de tintas Jetink da ação Necessaire C.O.R.E.S${regionPart}. Qual é a revenda participante mais próxima?`;
  return `https://wa.me/${JETINK_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
