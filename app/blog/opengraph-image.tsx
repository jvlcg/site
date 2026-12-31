import { cartaoDePagina, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt = "Blog do Dr. José Victor, CRM-GO 38508";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

export default function Og() {
  return cartaoDePagina({
    titulo: "Educação em saúde",
    linha: "Textos sobre clínica médica, check-up, sono, dor crônica e medicina esportiva, escritos para quem não é da área.",
  });
}
