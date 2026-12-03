export interface BrazilState {
  uf: string;
  name: string;
  preposition: 'em' | 'no' | 'na';
  region: 'Norte' | 'Nordeste' | 'Centro-Oeste' | 'Sudeste' | 'Sul';
  /** Estados vizinhos (fronteira direta), ordenados por proximidade comercial */
  neighbors: string[];
}

export const BRAZIL_STATES: readonly BrazilState[] = [
  { uf: 'AC', name: 'Acre', preposition: 'no', region: 'Norte', neighbors: ['AM', 'RO'] },
  { uf: 'AL', name: 'Alagoas', preposition: 'em', region: 'Nordeste', neighbors: ['PE', 'SE', 'BA'] },
  { uf: 'AP', name: 'Amapá', preposition: 'no', region: 'Norte', neighbors: ['PA'] },
  { uf: 'AM', name: 'Amazonas', preposition: 'no', region: 'Norte', neighbors: ['PA', 'RO', 'MT', 'AC', 'RR'] },
  { uf: 'BA', name: 'Bahia', preposition: 'na', region: 'Nordeste', neighbors: ['SE', 'AL', 'PE', 'PI', 'TO', 'GO', 'MG', 'ES'] },
  { uf: 'CE', name: 'Ceará', preposition: 'no', region: 'Nordeste', neighbors: ['RN', 'PB', 'PE', 'PI'] },
  { uf: 'DF', name: 'Distrito Federal', preposition: 'no', region: 'Centro-Oeste', neighbors: ['GO', 'MG'] },
  { uf: 'ES', name: 'Espírito Santo', preposition: 'no', region: 'Sudeste', neighbors: ['RJ', 'MG', 'BA'] },
  { uf: 'GO', name: 'Goiás', preposition: 'em', region: 'Centro-Oeste', neighbors: ['DF', 'MG', 'MS', 'MT', 'TO', 'BA'] },
  { uf: 'MA', name: 'Maranhão', preposition: 'no', region: 'Nordeste', neighbors: ['PI', 'TO', 'PA'] },
  { uf: 'MT', name: 'Mato Grosso', preposition: 'no', region: 'Centro-Oeste', neighbors: ['GO', 'MS', 'RO', 'AM', 'PA', 'TO'] },
  { uf: 'MS', name: 'Mato Grosso do Sul', preposition: 'no', region: 'Centro-Oeste', neighbors: ['SP', 'PR', 'GO', 'MG', 'MT'] },
  { uf: 'MG', name: 'Minas Gerais', preposition: 'em', region: 'Sudeste', neighbors: ['SP', 'RJ', 'ES', 'BA', 'GO', 'DF', 'MS'] },
  { uf: 'PA', name: 'Pará', preposition: 'no', region: 'Norte', neighbors: ['MA', 'TO', 'MT', 'AM', 'AP', 'RR'] },
  { uf: 'PB', name: 'Paraíba', preposition: 'na', region: 'Nordeste', neighbors: ['PE', 'RN', 'CE'] },
  { uf: 'PR', name: 'Paraná', preposition: 'no', region: 'Sul', neighbors: ['SP', 'SC', 'MS'] },
  { uf: 'PE', name: 'Pernambuco', preposition: 'em', region: 'Nordeste', neighbors: ['PB', 'AL', 'CE', 'BA', 'PI'] },
  { uf: 'PI', name: 'Piauí', preposition: 'no', region: 'Nordeste', neighbors: ['CE', 'PE', 'BA', 'MA', 'TO'] },
  { uf: 'RJ', name: 'Rio de Janeiro', preposition: 'no', region: 'Sudeste', neighbors: ['SP', 'MG', 'ES'] },
  { uf: 'RN', name: 'Rio Grande do Norte', preposition: 'no', region: 'Nordeste', neighbors: ['PB', 'CE'] },
  { uf: 'RS', name: 'Rio Grande do Sul', preposition: 'no', region: 'Sul', neighbors: ['SC'] },
  { uf: 'RO', name: 'Rondônia', preposition: 'em', region: 'Norte', neighbors: ['MT', 'AM', 'AC'] },
  { uf: 'RR', name: 'Roraima', preposition: 'em', region: 'Norte', neighbors: ['AM', 'PA'] },
  { uf: 'SC', name: 'Santa Catarina', preposition: 'em', region: 'Sul', neighbors: ['PR', 'RS'] },
  { uf: 'SP', name: 'São Paulo', preposition: 'em', region: 'Sudeste', neighbors: ['RJ', 'MG', 'PR', 'MS'] },
  { uf: 'SE', name: 'Sergipe', preposition: 'em', region: 'Nordeste', neighbors: ['BA', 'AL'] },
  { uf: 'TO', name: 'Tocantins', preposition: 'no', region: 'Norte', neighbors: ['GO', 'BA', 'MA', 'PA', 'MT', 'PI'] },
] as const;

export const STATE_BY_UF: Record<string, BrazilState> = Object.fromEntries(
  BRAZIL_STATES.map((state) => [state.uf, state])
);

export function getStateByUf(uf: string): BrazilState | undefined {
  return STATE_BY_UF[uf.trim().toUpperCase()];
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
