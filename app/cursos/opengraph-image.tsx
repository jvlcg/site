import { cartaoDePagina, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt = "Cursos e aulas em vídeo do Dr. José Victor, CRM-GO 38508";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

export default function Og() {
  return cartaoDePagina({
    titulo: "Cursos e aulas em vídeo",
    linha: "Reflexões e leituras dos textos do Dr. José Victor, abertas a qualquer pessoa.",
  });
}
