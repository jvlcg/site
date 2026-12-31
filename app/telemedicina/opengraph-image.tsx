import { cartaoDePagina, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt = "Telemedicina com o Dr. José Victor, CRM-GO 38508";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

export default function Og() {
  return cartaoDePagina({
    titulo: "Telemedicina para todo o Brasil",
    linha: "Consulta por vídeo, com análise dos seus exames e receita digital.",
    retrato: "/images/dr-bracos-cruzados.jpg",
  });
}
