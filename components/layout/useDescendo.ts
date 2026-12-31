"use client";

import { useEffect, useState } from "react";

/**
 * A pessoa está descendo a página, lendo?
 *
 * Os botões redondos da direita cobrem o fim das linhas no celular e em
 * notebook pequeno, onde a margem é mais estreita que eles. Enquanto ela
 * desce, os que podem esperar recolhem; voltam quando ela sobe ou chega ao fim
 * da página. O do WhatsApp fica: é por ele que se marca consulta.
 */
export function useDescendo() {
  const [descendo, setDescendo] = useState(false);

  useEffect(() => {
    let anterior = window.scrollY;
    const aoRolar = () => {
      const y = window.scrollY;
      if (Math.abs(y - anterior) < 8) return;
      const noFim = y + window.innerHeight > document.documentElement.scrollHeight - 200;
      setDescendo(y > anterior && y > 120 && !noFim);
      anterior = y;
    };
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  return descendo;
}
