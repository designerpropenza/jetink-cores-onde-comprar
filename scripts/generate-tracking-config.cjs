/**
 * Script de Automação de CI/CD Agnóstico (skill trackeamento-gtm)
 *
 * Gera em tempo de build/deploy no GitHub Actions (após `npm run build`):
 *   1. build/tracking-config/rastreio-config.php (e google-sa.json) fora da pasta pública
 *   2. out/assets/tracking-env.js com as variáveis públicas do Environment
 *   3. Injeta o GTM_ID (sem prefixo GTM-) nos HTMLs gerados em out/
 *
 * Nenhum segredo ou ID específico fica fixo no repositório.
 */

const fs = require('fs');
const path = require('path');

function phpEscape(value) {
  return String(value ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'");
}

function envStr(name, fallback = '') {
  const val = String(process.env[name] ?? '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .trim();
  return val || fallback;
}

function cleanToken(name, fallback = '') {
  return envStr(name, fallback).replace(/\s+/g, '');
}

function cleanDigits(name, fallback = '') {
  return envStr(name, fallback).replace(/\D+/g, '');
}

function cleanDomain(name, fallback = '') {
  return envStr(name, fallback)
    .replace(/^https?:\/\//i, '')
    .replace(/\/.*$/, '')
    .replace(/\s+/g, '');
}

function cleanOrigin(raw) {
  const s = String(raw ?? '').trim().replace(/\/+$/, '');
  if (!s) return '';
  const withProto = /^https?:\/\//i.test(s) ? s : `https://${s}`;
  return withProto.replace(/^(https?:\/\/[^/\s]+).*$/i, '$1').toLowerCase();
}

const gtmIdRaw = cleanToken('GTM_ID', 'GTM-XXXXXXX').toUpperCase();
const gtmCode = gtmIdRaw.replace(/^GTM-/i, '');
const gtmId = phpEscape(gtmCode ? `GTM-${gtmCode}` : 'GTM-XXXXXXX');

const metaPixelId = phpEscape(cleanDigits('META_PIXEL_ID'));
const ga4Id = phpEscape(cleanToken('GA4_MEASUREMENT_ID').toUpperCase());
const capiToken = phpEscape(cleanToken('META_CAPI_TOKEN', 'COLE_O_TOKEN_AQUI'));
const testEventCode = phpEscape(cleanToken('META_TEST_EVENT_CODE'));
const n8nWebhook = phpEscape(cleanToken('N8N_WEBHOOK_URL', 'COLE_A_URL_DO_WEBHOOK'));
const n8nWebhookMotor = phpEscape(cleanToken('N8N_WEBHOOK_MOTOR'));
const n8nSegredo = phpEscape(cleanToken('N8N_SEGREDO'));
const chaveSaude = phpEscape(cleanToken('CHAVE_SAUDE', 'troque-por-uma-frase-longa-segura'));
const turnstileSecret = phpEscape(cleanToken('TURNSTILE_SECRET'));

const endpointDir = envStr('ENDPOINT_DIR', 'jt').replace(/[^a-zA-Z0-9_-]/g, '') || 'jt';
const cookieSigla = envStr('COOKIE_SIGLA', 'jt').replace(/[^a-zA-Z0-9_]/g, '') || 'jt';
const cookieDominioRaw = cleanDomain('COOKIE_DOMINIO');
const cookieDominio = phpEscape(cookieDominioRaw);
const cookiePrivacidadeRaw = envStr('COOKIE_PRIVACIDADE', 'jetink_privacidade').replace(/\s+/g, '');
const cookiePrivacidade = phpEscape(cookiePrivacidadeRaw);
const privacidadeVersao = phpEscape(envStr('PRIVACIDADE_VERSAO', '2026-12-30'));
const categoriaConteudo = phpEscape(envStr('CATEGORIA_CONTEUDO', 'lp'));

const formId = envStr('FORM_ID', 'onde_comprar');
const formName = envStr('FORM_NAME', 'Onde Comprar Necessaire CORES');
const whatsappNumero = cleanDigits('WHATSAPP_NUMERO', '5521997152353');

// Google Ads (Data Manager API)
const googleCustomerId = phpEscape(cleanDigits('GOOGLE_CUSTOMER_ID'));
const googleLoginCustomerId = phpEscape(cleanDigits('GOOGLE_LOGIN_CUSTOMER_ID'));
const googleAcaoLead = phpEscape(cleanToken('GOOGLE_ACAO_LEAD'));
const googleAcaoWhatsapp = phpEscape(cleanToken('GOOGLE_ACAO_WHATSAPP'));
const googleAcaoCompra = phpEscape(cleanToken('GOOGLE_ACAO_COMPRA'));
const googleSaJson = envStr('GOOGLE_SA_JSON');

const origensRaw = envStr('ORIGENS_PERMITIDAS');
const origens = origensRaw
  ? Array.from(new Set(origensRaw.split(/[,;\s]+/).map(cleanOrigin).filter(Boolean)))
  : [];

const origensPhp = origens.length
  ? origens.map((o) => `        '${phpEscape(o)}',`).join('\n')
  : `        // Configure ORIGENS_PERMITIDAS nas Variables do GitHub Actions\n        'http://localhost:3000',\n        'http://localhost:5173',`;

const configContent = `<?php
/**
 * Configuração do rastreamento (skill trackeamento-gtm)
 * Gerado automaticamente via GitHub Actions (Secrets / Variables)
 */

return [
    // ------------------------------------------------------------ Site & Contêiner
    'gtm_id' => '${gtmId}',
    'dominio_cookie' => '${cookieDominio}',
    'origens' => [
${origensPhp}
    ],
    'ga4_measurement_id' => '${ga4Id}',
    'categoria_conteudo' => '${categoriaConteudo}',

    // ------------------------------------------------------------ Meta Ads (CAPI)
    'pixel_id' => '${metaPixelId}',
    'capi_token' => '${capiToken}',
    'test_event_code' => '${testEventCode}',
    'graph_versao' => 'v21.0',

    // ------------------------------------------------------------ Leads (n8n / CRM)
    'n8n_webhook_lead' => '${n8nWebhook}',
    'n8n_webhook_motor' => '${n8nWebhookMotor}',
    'n8n_segredo' => '${n8nSegredo}',

    // ------------------------------------------------------------ LGPD & Privacidade
    'cookie_privacidade' => '${cookiePrivacidade}',
    'privacidade_versao' => '${privacidadeVersao}',

    // ------------------------------------------------------------ Banco local e Diagnóstico de Saúde
    'banco' => __DIR__ . '/rastreio-dados.sqlite',
    'chave_saude' => '${chaveSaude}',
    'turnstile_secret' => '${turnstileSecret}',

    // ------------------------------------------------------------ Google Ads (Data Manager API)
    'google_sa_arquivo' => __DIR__ . '/google-sa.json',
    'google_customer_id' => '${googleCustomerId}',
    'google_login_customer_id' => '${googleLoginCustomerId}',
    'google_acao_lead' => '${googleAcaoLead}',
    'google_acao_whatsapp' => '${googleAcaoWhatsapp}',
    'google_acao_compra' => '${googleAcaoCompra}',
    'google_validate_only' => false,
];
`;

const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'out');
const buildConfigDir = path.join(rootDir, 'build', 'tracking-config');

// 1. Gera fora da pasta pública (build/tracking-config/)
fs.mkdirSync(buildConfigDir, { recursive: true });
const configPath = path.join(buildConfigDir, 'rastreio-config.php');
fs.writeFileSync(configPath, configContent.trim() + '\n', 'utf8');
console.log(`✓ [trackeamento-gtm] Gerado: ${configPath}`);

if (googleSaJson.trim()) {
  const saPath = path.join(buildConfigDir, 'google-sa.json');
  fs.writeFileSync(saPath, googleSaJson.trim() + '\n', 'utf8');
  console.log(`✓ [trackeamento-gtm] Gerado: ${saPath}`);
}

// 2. Gera out/assets/tracking-env.js para o frontend ler configurações públicas do Environment
const trackingEnv = {
  endpointDir,
  cookieSigla,
  cookiePrivacidade: cookiePrivacidadeRaw,
  cookieDominio: cookieDominioRaw,
  formId,
  formName,
  whatsappNumero,
};

const outAssetsDir = path.join(outDir, 'assets');
if (fs.existsSync(outDir)) {
  fs.mkdirSync(outAssetsDir, { recursive: true });
  const trackingEnvPath = path.join(outAssetsDir, 'tracking-env.js');
  fs.writeFileSync(
    trackingEnvPath,
    `// Gerado automaticamente pelo CI/CD (vars do Environment)\nwindow.__TRACKING_CONFIG__ = ${JSON.stringify(trackingEnv, null, 2)};\n`,
    'utf8'
  );
  console.log(`✓ [trackeamento-gtm] Atualizado: ${trackingEnvPath}`);
}

// 3. Injeta GTM_ID nos HTMLs do build (out/)
function collectHtmlFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

for (const file of collectHtmlFiles(outDir)) {
  let html = fs.readFileSync(file, 'utf8');
  if (!html.includes('__GTM_CODE__') && endpointDir === 'jt') continue;
  html = html.replace(/__GTM_CODE__/g, gtmCode);
  if (endpointDir !== 'jt') {
    html = html.replace(/\/jt\/l\.php/g, `/${endpointDir}/l.php`);
  }
  fs.writeFileSync(file, html, 'utf8');
  console.log(`✓ [trackeamento-gtm] GTM (${gtmCode}) injetado em: ${path.relative(rootDir, file)}`);
}
