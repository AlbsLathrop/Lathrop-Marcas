'use client';

import type { ReactNode } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

// Aparición suave al hacer scroll. Sin movimiento si el usuario pidió reducir animaciones (ver globals.css).
export default function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useScrollAnimation();
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
