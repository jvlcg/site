"use client";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { useEffect } from "react";

const CLARO = "#ffffff";
const ESCURO = "#101714";

/**
 * A barra do navegador no celular, da cor da página, e não do tema do aparelho.
 *
 * O script roda antes da primeira pintura, logo depois do script do next-themes,
 * que já pôs a classe no `<html>`. Com a cor só no React, quem escolheu o claro
 * via a barra escura em cima da página branca até o site acordar: quase um
 * segundo num celular lento.
 *
 * A etiqueta é criada pelo script, e não pelo React: se os dois escrevessem a
 * mesma, a hidratação criaria uma segunda e o navegador ficaria com a errada.
 */
const PINTAR_BARRA = `(function(){var m=document.createElement("meta");m.name="theme-color";m.content=document.documentElement.classList.contains("light")?"${CLARO}":"${ESCURO}";document.head.appendChild(m)})()`;

function CorDaBarra() {
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", resolvedTheme === "light" ? CLARO : ESCURO);
  }, [resolvedTheme]);
  return <script dangerouslySetInnerHTML={{ __html: PINTAR_BARRA }} />;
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
