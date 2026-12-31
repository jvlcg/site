import { cartaoDePagina, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt = "Clínica médica e check-up com o Dr. José Victor, CRM-GO 38508";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

export default function Og() {
  return cartaoDePagina({
    titulo: "Clínica médica e check-up",
    linha: "Prevenção conforme o risco de cada pessoa e acompanhamento contínuo, a partir dos 14 anos.",
    retrato: "/images/dr-jaleco-de-frente.jpg",
  });
}
