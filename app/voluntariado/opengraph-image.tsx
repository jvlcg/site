import { cartaoDePagina, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt = "Projetos voluntários do Dr. José Victor, CRM-GO 38508";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

export default function Og() {
  return cartaoDePagina({
    titulo: "Projetos voluntários",
    linha: "O trabalho comunitário já realizado e as iniciativas que ainda vão começar.",
  });
}
