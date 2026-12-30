# Rastreamento Agnóstico · GitHub Actions Environment (`production`)

Este projeto usa a skill `trackeamento-gtm` com configuração **100% agnóstica**: nenhum token, chave ou ID específico fica gravado no repositório. Tudo é injetado em tempo de deploy pelo workflow [deploy.yml](../../.github/workflows/deploy.yml) a partir do Environment `production`.

- **Environment `production` (Secrets e Variables):** https://github.com/designerpropenza/jetink-cores-onde-comprar/settings/environments
- **Repository Secrets (fallback FTP, se necessário):** https://github.com/designerpropenza/jetink-cores-onde-comprar/settings/secrets/actions
- **Repository Variables:** https://github.com/designerpropenza/jetink-cores-onde-comprar/settings/variables/actions

## 1. Secrets (`production`)

| Secret | Obrigatória? | Descrição |
|---|---|---|
| `META_CAPI_TOKEN` | Sim | Token da API de Conversões da Meta |
| `GOOGLE_SA_JSON` | Sim | JSON completo da Service Account do Google Ads (Data Manager API) |
| `N8N_SEGREDO` | Opcional | Segredo enviado no header `X-Webhook-Secret` para o n8n |
| `CHAVE_SAUDE` | Opcional | Frase secreta para consultar `/jt/saude.php?chave=...` |
| `SSH_USER` | Infra (SSH) | Usuário SSH da Hostinger (ativa o deploy via SSH fora da `public_html`) |
| `SSH_HOST` | Infra (SSH) | Host/IP SSH da Hostinger |
| `SSH_KEY` | Infra (SSH) | Chave privada SSH da Hostinger |

*(As secrets `FTP_HOST`, `FTP_USER` e `FTP_PASS` permanecem em Repository Secrets como fallback caso `SSH_USER` esteja vazio.)*

## 2. Variables (`production`)

| Variable | Obrigatória? | Exemplo / Valor sugerido |
|---|---|---|
| `GTM_ID` | Sim | Mesmo da Ficha técnica Jetink (`1dfj1yrxv4y`) |
| `GA4_MEASUREMENT_ID` | Sim | Mesmo da Ficha técnica Jetink (`1dfj1yrxv4y`) |
| `META_PIXEL_ID` | Sim | Mesmo da Ficha técnica Jetink (`1dfj1yrxv4y`) |
| `N8N_WEBHOOK_URL` | Sim | URL `https://...` do webhook de leads no n8n |
| `ORIGENS_PERMITIDAS` | Sim | `https://acaonecessaire2027.jetink.com.br,https://jetink.com.br` |
| `COOKIE_DOMINIO` | Sim | `.jetink.com.br` |
| `FORM_NAME` | Sim | `Onde Comprar Necessaire CORES` |
| `GOOGLE_CUSTOMER_ID` | Sim | ID do Google Ads sem hífens |
| `GOOGLE_LOGIN_CUSTOMER_ID` | Se usar MCC | ID da MCC sem hífens |
| `GOOGLE_ACAO_LEAD` | Sim | ID da ação de conversão de Lead no Google Ads |
| `GOOGLE_ACAO_WHATSAPP` | Opcional | ID da ação de conversão de WhatsApp no Google Ads |
| `META_TEST_EVENT_CODE` | Opcional | Código de teste temporário do Gerenciador de Eventos (limpar após testar) |
| `SSH_TRACKING_DIR` | Infra (SSH) | Pasta fora da pública onde fica `rastreio-config.php` (ex.: `domains/acaonecessaire2027.jetink.com.br`) |

## 3. Diagnóstico pós-deploy

Após o deploy na URL pública, rode:

```bash
python -I ~/.agents/skills/trackeamento-gtm/scripts/diagnostico_site.py https://acaonecessaire2027.jetink.com.br jt GTM-XXXXXXX
```
