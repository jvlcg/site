"use client";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { useEffect, useState } from "react";

/**
 * A barra do navegador no celular, da cor da página.
 *
 * Seguia o tema do aparelho, e o site não segue: quem usa o celular no modo
 * escuro via uma barra preta em cima da página branca.
 */
function CorDaBarra() {
  const { resolvedTheme } = useTheme();
  const [montou, setMontou] = useState(false);
  useEffect(() => setMontou(true), []);
  return <meta name="theme-color" content={montou && resolvedTheme === "dark" ? "#101714" : "#ffffff"} />;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    /**
     * O tema claro é o padrão de quem chega pela primeira vez: é o que a maioria
     * espera de um site de consultório, e não surpreende quem abre o link em
     * ambiente iluminado. Quem prefere o escuro troca no botão do cabeçalho, e a
     * escolha fica guardada para as próximas visitas.
     *
     * `enableSystem` fica desligado de propósito — com ele, quem usa o celular
     * no modo escuro cairia direto no tema escuro, o oposto do pedido.
     */
    <NextThemesProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <CorDaBarra />
      {children}
    </NextThemesProvider>
  );
}
