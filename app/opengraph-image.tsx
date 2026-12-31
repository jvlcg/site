import { cartaoDePagina, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt = "Dr. José Victor Lisboa Cardoso Gomes, médico, CRM-GO 38508";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

export default function Og() {
  return cartaoDePagina({
    titulo: "Clínica médica e medicina esportiva, com tempo para ouvir você",
    linha: "Em Goiânia, no Setor Sul, ou por vídeo para todo o Brasil.",
    retrato: "/images/dr-jaleco-de-lado.jpg",
  });
}
