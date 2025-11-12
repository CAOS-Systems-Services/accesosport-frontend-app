'use client';

import { useEffect, useRef } from 'react';
import { initializeDI } from './providers';

export function DIInitializer({ children }: { children: React.ReactNode }) {
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      initializeDI();
      initialized.current = true;
    }
  }, []);

  return <>{children}</>;
}
