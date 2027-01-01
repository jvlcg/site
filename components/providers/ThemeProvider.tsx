"use client";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { useEffect, useState } from "react";

/**
 * A barra do navegador no celular, da cor da página: a da página, e não a do
 * aparelho, porque o site não segue o tema do aparelho.
 */
function CorDaBarra() {
  const { resolvedTheme } = useTheme();
  const [montou, setMontou] = useState(false);
  useEffect(() => setMontou(true), []);
  return <meta name="theme-color" content={montou && resolvedTheme === "light" ? "#ffffff" : "#101714"} />;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    /**
     * O tema escuro é o padrão de quem chega, seja qual for o tema do aparelho:
     * decisão do médico (jan/2027). Quem prefere o claro troca no botão do
     * cabeçalho, e a escolha fica guardada para as próximas visitas.
     *
     * `enableSystem` fica desligado de propósito: com ele, quem usa o aparelho
     * no modo claro cairia direto no tema claro, o oposto do pedido.
     *
     * O `<html>` do `app/layout.tsx` já sai do servidor com a classe `dark`. Sem
     * ela, quem bloqueia cookies ou JavaScript via a página clara.
     */
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <CorDaBarra />
      {children}
    </NextThemesProvider>
  );
}
