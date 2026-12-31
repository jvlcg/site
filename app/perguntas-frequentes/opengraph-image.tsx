import { cartaoDePagina, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt = "Perguntas frequentes ao consultório do Dr. José Victor, CRM-GO 38508";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

export default function Og() {
  return cartaoDePagina({
    titulo: "Perguntas frequentes",
    linha: "Agendamento, consultório, telemedicina e o que é atendido na consulta.",
    retrato: "/images/clinica/recepcao-clinica.jpg",
  });
}
