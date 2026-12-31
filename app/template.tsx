"use client";

import { useEffect, useState } from "react";

/** Vira `true` quando a primeira página monta, e fica assim até recarregar. */
let jaAbriu = false;

/**
 * Entrada curta ao trocar de página, e só ao trocar.
 *
 * A primeira página abre pronta. Com a entrada também nela, tudo nascia
 * invisível: medido num celular lento, o título levava 0,4 s a mais para
 * aparecer, e o Chrome só marcava o LCP quando a fonte chegava.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const [entra] = useState(jaAbriu);
  useEffect(() => {
    jaAbriu = true;
  }, []);
  return <div className={entra ? "route-enter" : undefined}>{children}</div>;
}
