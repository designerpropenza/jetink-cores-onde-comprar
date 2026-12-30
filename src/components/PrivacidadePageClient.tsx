'use client';

import { useEffect, useState } from 'react';
import { getTrackingConfig, lerCookie, pushDataLayer } from '@/lib/tracking';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export function PrivacidadePageClient() {
  const [medicao, setMedicao] = useState(true);
  const [anuncios, setAnuncios] = useState(true);
  const [statusMsg, setStatusMsg] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const cfg = getTrackingConfig();
    const cookieName = cfg.cookiePrivacidade || 'jetink_privacidade';
    const raw = lerCookie(cookieName);
    if (raw) {
      setMedicao(!/medicao=0/.test(raw));
      setAnuncios(!/anuncios=0/.test(raw));
    }
  }, []);

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    setStatusMsg('');

    const cfg = getTrackingConfig();
    const endpointDir = cfg.endpointDir || 'jt';

    try {
      const resp = await fetch(`/${endpointDir}/p.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          medicao: medicao ? 1 : 0,
          anuncios: anuncios ? 1 : 0,
          origem: 'preferencias',
        }),
        credentials: 'same-origin',
      });
      if (!resp.ok) throw new Error('status');
      pushDataLayer({ event: 'privacidade_atualizada' });
      setStatusMsg('Preferências salvas.');
    } catch {
      setStatusMsg('Não foi possível salvar. Tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <SiteHeader showCta={false} brandHref="/" />

      <main style={{ maxWidth: '820px', margin: '0 auto', padding: '48px 20px 72px' }}>
        <a
          href="/"
          style={{
            display: 'inline-block',
            marginBottom: '20px',
            color: 'var(--cmyk-c)',
            fontSize: '0.92rem',
          }}
        >
          ← Voltar para a página principal
        </a>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.75rem, 3vw, 2.2rem)',
            color: '#fff',
            marginBottom: '8px',
          }}
        >
          Política de Privacidade
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '28px' }}>
          Última atualização: 30 de dezembro de 2026
        </p>

        <section
          id="preferencias"
          style={{
            background: '#090e16',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            borderRadius: '14px',
            padding: '22px',
            marginBottom: '36px',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.25rem',
              color: '#fff',
              marginBottom: '8px',
            }}
          >
            Suas preferências
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '14px' }}>
            Você pode ajustar abaixo quais categorias deseja manter ativas:
          </p>

          <label
            style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
              padding: '12px 0',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              cursor: 'pointer',
            }}
          >
            <input
              type="checkbox"
              checked={medicao}
              onChange={(e) => setMedicao(e.target.checked)}
              style={{ width: '18px', height: '18px', marginTop: '3px', accentColor: '#00aeef' }}
            />
            <span>
              <strong style={{ color: '#fff', display: 'block' }}>Medição de audiência</strong>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Ajuda a entender quais páginas e revendas são mais procuradas.
              </span>
            </span>
          </label>

          <label
            style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
              padding: '12px 0',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              cursor: 'pointer',
            }}
          >
            <input
              type="checkbox"
              checked={anuncios}
              onChange={(e) => setAnuncios(e.target.checked)}
              style={{ width: '18px', height: '18px', marginTop: '3px', accentColor: '#00aeef' }}
            />
            <span>
              <strong style={{ color: '#fff', display: 'block' }}>Anúncios</strong>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Permite medir conversões e resultados das campanhas na Meta e no Google.
              </span>
            </span>
          </label>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '12px' }}>
            <button
              type="button"
              onClick={() => void handleSave()}
              disabled={saving}
              className="btn btn-sm btn-primary"
            >
              {saving ? 'Salvando...' : 'Salvar preferências'}
            </button>
            {statusMsg ? (
              <span style={{ color: 'var(--cmyk-c)', fontSize: '0.9rem' }}>{statusMsg}</span>
            ) : null}
          </div>
        </section>

        <div style={{ display: 'grid', gap: '20px', color: '#cbd5e1', lineHeight: 1.7 }}>
          <section>
            <h2 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '6px' }}>
              1. Quem somos
            </h2>
            <p>
              A <strong>Jetink Special Liquids</strong>, inscrita no CNPJ sob o nº{' '}
              <strong>44.189.200/0001-00</strong>, é a <strong>controladora</strong> dos dados
              pessoais tratados neste site, nos termos do art. 5º, VI, da Lei nº 13.709/2018
              (LGPD).
            </p>
            <p>
              Esta política explica quais dados coletamos em{' '}
              <strong>https://acaonecessaire2027.jetink.com.br</strong>, para que usamos, com quem
              compartilhamos e como você pode exercer seus direitos, inclusive o de{' '}
              <strong>se opor</strong> à medição no bloco acima.
            </p>
          </section>

          <section>
            <h2 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '6px' }}>2. Resumo</h2>
            <ul style={{ paddingLeft: '20px', display: 'grid', gap: '6px' }}>
              <li>
                Usamos ferramentas do Google e da Meta para medir audiência e resultados de
                campanhas desde o primeiro acesso, com base em <strong>legítimo interesse</strong>{' '}
                (art. 7º, IX, da LGPD).
              </li>
              <li>
                Você pode desativar a medição e os anúncios a qualquer momento em{' '}
                <a href="#preferencias" style={{ color: 'var(--cmyk-c)' }}>
                  Suas preferências
                </a>
                .
              </li>
              <li>
                Os dados do formulário servem para liberar as revendas do seu estado e encaminhar
                seu atendimento. Para medição de anúncios, e-mail e telefone são convertidos em
                hash SHA-256 antes do envio às plataformas.
              </li>
              <li>
                <strong>Não vendemos</strong> dados pessoais.
              </li>
            </ul>
          </section>

          <section>
            <h2 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '6px' }}>
              3. Seus direitos e contato (LGPD)
            </h2>
            <p>
              Pelo art. 18 da LGPD, você pode confirmar o tratamento, acessar, corrigir, pedir
              eliminação ou se opor ao uso baseado em legítimo interesse:
            </p>
            <ul style={{ paddingLeft: '20px', marginTop: '8px' }}>
              <li>
                <strong>E-mail de privacidade:</strong>{' '}
                <a href="mailto:financeiro@jetink.com.br" style={{ color: 'var(--cmyk-c)' }}>
                  financeiro@jetink.com.br
                </a>
              </li>
              <li>
                <strong>WhatsApp oficial:</strong> (21) 99715-2353
              </li>
            </ul>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
