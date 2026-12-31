import { cartaoDePagina, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt = "Aplicativos indicados pelo Dr. José Victor, CRM-GO 38508";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

export default function Og() {
  return cartaoDePagina({
    titulo: "Aplicativos",
    linha: "Aplicativos autorais e recomendações para médicos e pacientes.",
  });
}
