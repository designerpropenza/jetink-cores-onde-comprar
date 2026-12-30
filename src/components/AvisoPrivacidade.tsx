'use client';

import { useEffect, useState } from 'react';
import { getTrackingConfig, lerCookie, pushDataLayer } from '@/lib/tracking';

export function AvisoPrivacidade() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const cfg = getTrackingConfig();
    const cookieName = cfg.cookiePrivacidade || 'jetink_privacidade';
    if (!lerCookie(cookieName)) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleEntendi = async () => {
    setVisible(false);
    const cfg = getTrackingConfig();
    const endpointDir = cfg.endpointDir || 'jt';

    try {
      await fetch(`/${endpointDir}/p.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ medicao: 1, anuncios: 1, origem: 'entendi' }),
        credentials: 'same-origin',
      });
      pushDataLayer({ event: 'privacidade_atualizada' });
    } catch {
      // Silencioso para nunca bloquear navegação
    }
  };

  return (
    <aside
      aria-label="Aviso de privacidade"
      style={{
        position: 'fixed',
        left: '16px',
        right: '16px',
        bottom: '16px',
        maxWidth: '520px',
        zIndex: 9999,
        background: '#0b111a',
        color: '#e2e8f0',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: '14px',
        padding: '14px 16px',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        fontSize: '0.88rem',
        lineHeight: 1.45,
      }}
    >
      <p style={{ margin: 0, flex: '1 1 260px' }}>
        Usamos cookies de medição e anúncios para melhorar esta página. Consulte a{' '}
        <a
          href="/politica-de-privacidade"
          style={{ color: '#00aeef', textDecoration: 'underline' }}
        >
          Política de Privacidade
        </a>{' '}
        ou{' '}
        <a
          href="/politica-de-privacidade#preferencias"
          style={{ color: '#00aeef', textDecoration: 'underline' }}
        >
          configure cookies
        </a>
        .
      </p>
      <button
        type="button"
        onClick={() => void handleEntendi()}
        className="btn btn-sm btn-primary"
        style={{ flexShrink: 0 }}
      >
        Entendi
      </button>
    </aside>
  );
}
