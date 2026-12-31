import { cartaoDePagina, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt = "Poemas do Dr. José Victor";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

export default function Og() {
  return cartaoDePagina({
    titulo: "Poemas",
    linha: "Sem relação com a atividade clínica.",
    rubrica: "Escrita pessoal",
  });
}
