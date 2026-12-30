export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-content">
        <div className="footer-brand">
          <img
            src="/assets/logo-jetink.png"
            alt="Jetink Special Liquids"
            className="footer-logo-img"
            width={172}
            height={40}
            loading="lazy"
          />
          <p className="footer-copy">
            C.O.R.E.S — para dar vida às ideias. Jetink Special Liquids.
          </p>
        </div>
        <div className="footer-meta">
          <span>
            Ação válida exclusivamente em revendas participantes, enquanto durarem os estoques.
          </span>
          <span style={{ display: 'inline-flex', gap: '14px', marginTop: '6px' }}>
            <a href="/politica-de-privacidade" style={{ color: 'var(--cmyk-c)' }}>
              Política de Privacidade
            </a>
            <a href="/politica-de-privacidade#preferencias" style={{ color: 'var(--cmyk-c)' }}>
              Configurar cookies
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
