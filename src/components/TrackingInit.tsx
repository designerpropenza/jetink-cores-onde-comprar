'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { capturarOrigem, pushDataLayer } from '@/lib/tracking';

function resolveTipoPagina(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/revendas-liberadas') return 'revendas_liberadas';
  if (clean === '/politica-de-privacidade') return 'privacidade';
  return 'home';
}

export function TrackingInit() {
  const pathname = usePathname() || '/';

  useEffect(() => {
    capturarOrigem();
  }, []);

  useEffect(() => {
    const tipoPagina = resolveTipoPagina(pathname);
    pushDataLayer({
      event: 'page_view',
      page_path: pathname,
      tipo_pagina: tipoPagina,
    });
  }, [pathname]);

  return null;
}
