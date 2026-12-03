export interface BrazilState {
  uf: string;
  name: string;
  preposition: 'em' | 'no' | 'na';
  region: 'Norte' | 'Nordeste' | 'Centro-Oeste' | 'Sudeste' | 'Sul';
  /** Coordenadas aproximadas da capital (para cálculo do estado mais próximo disponível) */
  lat: number;
  lng: number;
  /** Estados vizinhos (fronteira direta), ordenados por proximidade comercial */
  neighbors: string[];
}

export const BRAZIL_STATES: readonly BrazilState[] = [
  { uf: 'AC', name: 'Acre', preposition: 'no', region: 'Norte', lat: -9.974, lng: -67.809, neighbors: ['AM', 'RO'] },
  { uf: 'AL', name: 'Alagoas', preposition: 'em', region: 'Nordeste', lat: -9.666, lng: -35.735, neighbors: ['PE', 'SE', 'BA'] },
  { uf: 'AP', name: 'Amapá', preposition: 'no', region: 'Norte', lat: 0.034, lng: -51.069, neighbors: ['PA'] },
  { uf: 'AM', name: 'Amazonas', preposition: 'no', region: 'Norte', lat: -3.119, lng: -60.021, neighbors: ['PA', 'RO', 'MT', 'AC', 'RR'] },
  { uf: 'BA', name: 'Bahia', preposition: 'na', region: 'Nordeste', lat: -12.971, lng: -38.501, neighbors: ['SE', 'AL', 'PE', 'PI', 'TO', 'GO', 'MG', 'ES'] },
  { uf: 'CE', name: 'Ceará', preposition: 'no', region: 'Nordeste', lat: -3.731, lng: -38.526, neighbors: ['RN', 'PB', 'PE', 'PI'] },
  { uf: 'DF', name: 'Distrito Federal', preposition: 'no', region: 'Centro-Oeste', lat: -15.793, lng: -47.882, neighbors: ['GO', 'MG'] },
  { uf: 'ES', name: 'Espírito Santo', preposition: 'no', region: 'Sudeste', lat: -20.315, lng: -40.312, neighbors: ['RJ', 'MG', 'BA'] },
  { uf: 'GO', name: 'Goiás', preposition: 'em', region: 'Centro-Oeste', lat: -16.686, lng: -49.264, neighbors: ['DF', 'MG', 'MS', 'MT', 'TO', 'BA'] },
  { uf: 'MA', name: 'Maranhão', preposition: 'no', region: 'Nordeste', lat: -2.53, lng: -44.306, neighbors: ['PI', 'TO', 'PA'] },
  { uf: 'MT', name: 'Mato Grosso', preposition: 'no', region: 'Centro-Oeste', lat: -15.601, lng: -56.097, neighbors: ['GO', 'MS', 'RO', 'AM', 'PA', 'TO'] },
  { uf: 'MS', name: 'Mato Grosso do Sul', preposition: 'no', region: 'Centro-Oeste', lat: -20.469, lng: -54.62, neighbors: ['SP', 'PR', 'GO', 'MG', 'MT'] },
  { uf: 'MG', name: 'Minas Gerais', preposition: 'em', region: 'Sudeste', lat: -19.916, lng: -43.934, neighbors: ['SP', 'RJ', 'ES', 'BA', 'GO', 'DF', 'MS'] },
  { uf: 'PA', name: 'Pará', preposition: 'no', region: 'Norte', lat: -1.455, lng: -48.502, neighbors: ['MA', 'TO', 'MT', 'AM', 'AP', 'RR'] },
  { uf: 'PB', name: 'Paraíba', preposition: 'na', region: 'Nordeste', lat: -7.119, lng: -34.845, neighbors: ['PE', 'RN', 'CE'] },
  { uf: 'PR', name: 'Paraná', preposition: 'no', region: 'Sul', lat: -25.428, lng: -49.273, neighbors: ['SP', 'SC', 'MS'] },
  { uf: 'PE', name: 'Pernambuco', preposition: 'em', region: 'Nordeste', lat: -8.047, lng: -34.877, neighbors: ['PB', 'AL', 'CE', 'BA', 'PI'] },
  { uf: 'PI', name: 'Piauí', preposition: 'no', region: 'Nordeste', lat: -5.089, lng: -42.801, neighbors: ['CE', 'PE', 'BA', 'MA', 'TO'] },
  { uf: 'RJ', name: 'Rio de Janeiro', preposition: 'no', region: 'Sudeste', lat: -22.906, lng: -43.172, neighbors: ['SP', 'MG', 'ES'] },
  { uf: 'RN', name: 'Rio Grande do Norte', preposition: 'no', region: 'Nordeste', lat: -5.794, lng: -35.211, neighbors: ['PB', 'CE'] },
  { uf: 'RS', name: 'Rio Grande do Sul', preposition: 'no', region: 'Sul', lat: -30.034, lng: -51.217, neighbors: ['SC'] },
  { uf: 'RO', name: 'Rondônia', preposition: 'em', region: 'Norte', lat: -8.761, lng: -63.903, neighbors: ['MT', 'AM', 'AC'] },
  { uf: 'RR', name: 'Roraima', preposition: 'em', region: 'Norte', lat: 2.823, lng: -60.675, neighbors: ['AM', 'PA'] },
  { uf: 'SC', name: 'Santa Catarina', preposition: 'em', region: 'Sul', lat: -27.595, lng: -48.548, neighbors: ['PR', 'RS'] },
  { uf: 'SP', name: 'São Paulo', preposition: 'em', region: 'Sudeste', lat: -23.55, lng: -46.633, neighbors: ['RJ', 'MG', 'PR', 'MS'] },
  { uf: 'SE', name: 'Sergipe', preposition: 'em', region: 'Nordeste', lat: -10.947, lng: -37.073, neighbors: ['BA', 'AL'] },
  { uf: 'TO', name: 'Tocantins', preposition: 'no', region: 'Norte', lat: -10.184, lng: -48.333, neighbors: ['GO', 'BA', 'MA', 'PA', 'MT', 'PI'] },
] as const;

export const STATE_BY_UF: Record<string, BrazilState> = Object.fromEntries(
  BRAZIL_STATES.map((state) => [state.uf, state])
);

export function getStateByUf(uf: string): BrazilState | undefined {
  return STATE_BY_UF[uf.trim().toUpperCase()];
}

/** Distância geográfica aproximada (em km) entre dois estados via fórmula de Haversine */
export function getStateDistanceKm(ufA: string, ufB: string): number {
  const a = getStateByUf(ufA);
  const b = getStateByUf(ufB);
  if (!a || !b) return Number.POSITIVE_INFINITY;
  if (a.uf === b.uf) return 0;

  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h = sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLng * sinLng;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

const REGION_SLUGS: Record<string, string> = {
  sul: 'no Sul',
  sudeste: 'no Sudeste',
  nordeste: 'no Nordeste',
  norte: 'no Norte',
  'centro-oeste': 'no Centro-Oeste',
  centrooeste: 'no Centro-Oeste',
};

/**
 * Resolve variação de título/selo por região via parâmetro na URL (?regiao=sul ou ?uf=SP)
 * Exemplo de saída: "NECESSAIRE C.O.R.E.S JETINK NO SUL"
 */
export function resolveRegionalBadge(paramRaw: string | null): {
  badgeText: string;
  preselectedUf?: string;
} {
  const defaultBadge = 'NECESSAIRE C.O.R.E.S JETINK';
  if (!paramRaw) {
    return { badgeText: defaultBadge };
  }

  const normalized = paramRaw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (REGION_SLUGS[normalized]) {
    return {
      badgeText: `${defaultBadge} ${REGION_SLUGS[normalized].toUpperCase()}`,
    };
  }

  // Checa se veio uma UF (ex: ?regiao=SP ou ?uf=PR)
  const byUf = getStateByUf(paramRaw);
  if (byUf) {
    return {
      badgeText: `${defaultBadge} ${byUf.preposition.toUpperCase()} ${byUf.name.toUpperCase()}`,
      preselectedUf: byUf.uf,
    };
  }

  // Checa por nome de estado
  const byName = BRAZIL_STATES.find(
    (s) =>
      s.name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') === normalized
  );
  if (byName) {
    return {
      badgeText: `${defaultBadge} ${byName.preposition.toUpperCase()} ${byName.name.toUpperCase()}`,
      preselectedUf: byName.uf,
    };
  }

  return { badgeText: defaultBadge };
}
