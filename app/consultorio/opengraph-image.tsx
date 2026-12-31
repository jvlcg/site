import { fotoDa } from "@/lib/gallery";
import { cartaoDeFoto, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt = "Fachada da Clínica Fisiogyn, na Rua 94, Setor Sul, Goiânia";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

export default function Og() {
  return cartaoDeFoto(fotoDa("fachada"));
}
