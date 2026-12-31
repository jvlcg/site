import { cartaoDePagina, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt = "Contato do consultório do Dr. José Victor, CRM-GO 38508";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

export default function Og() {
  return cartaoDePagina({
    titulo: "Contato e agendamento",
    linha: "Pelo WhatsApp, com a secretaria do consultório.",
    retrato: "/images/clinica/entrada.jpg",
  });
}
