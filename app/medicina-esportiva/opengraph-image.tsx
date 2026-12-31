import { cartaoDePagina, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt = "Medicina esportiva com o Dr. José Victor, CRM-GO 38508";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

export default function Og() {
  return cartaoDePagina({
    titulo: "Medicina esportiva",
    linha: "Avaliação para treinar com segurança, investigação de dor e volta ao esporte depois de uma lesão.",
    retrato: "/images/dr-camisa-azul.jpg",
  });
}
