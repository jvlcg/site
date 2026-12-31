import { cartaoDePagina, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt = "Quem é o Dr. José Victor Lisboa Cardoso Gomes, CRM-GO 38508";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

export default function Og() {
  return cartaoDePagina({
    titulo: "Quem é o Dr. José Victor",
    linha: "Médico pela PUC Goiás, com pesquisa publicada em dor, intervenção guiada por imagem e trauma.",
    retrato: "/images/dr-na-poltrona.jpg",
  });
}
