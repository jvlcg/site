import { site } from "./site-config";

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

/**
 * As fotos da clínica.
 *
 * `width` e `height` são as medidas reais do arquivo: a home e a galeria
 * decidem por elas o que é foto em pé e o que é deitada, e mostram tudo sem
 * cortar. Três destas fotos passaram meses gravadas de lado, com medida de
 * foto deitada, e pareciam mal recortadas. Foto nova: conferir se está de pé.
 *
 * Ao trocar uma foto, troque também o nome do arquivo. A Vercel guarda a
 * versão otimizada pelo endereço, e com o nome antigo a foto antiga continua
 * no ar.
 */
const FOTOS = {
  fachada: {
    alt: `Fachada da Clínica Fisiogyn, onde o ${site.shortName} atende, na Rua 94, Setor Sul, Goiânia`,
    caption: "Fachada, na Rua 94",
    width: 1600,
    height: 1067,
  },
  entrada: {
    alt: "Entrada da clínica, com porta de vidro e um vaso de planta ao lado",
    caption: "Entrada",
    width: 1067,
    height: 1600,
  },
  "recepcao-clinica": {
    alt: "Recepção da clínica, com cadeiras pretas e quadros na parede",
    caption: "Recepção",
    width: 1067,
    height: 1600,
  },
  "sala-de-espera": {
    alt: "Sala de espera da clínica, com cadeiras e portas dos consultórios ao fundo",
    caption: "Sala de espera",
    width: 1600,
    height: 1067,
  },
  "consultorio-porta": {
    alt: "Porta do consultório no fim do corredor, com cadeiras de espera ao lado",
    caption: "Consultório",
    width: 1600,
    height: 2400,
  },
  "sala-de-atendimento": {
    alt: "Sala de atendimento, com mesa, computador e janela com persiana",
    caption: "Sala de atendimento",
    width: 1067,
    height: 1600,
  },
  "estrutura-diagnostico": {
    alt: "Sala de raio-x da Clínica Fisiogyn",
    caption: "Raio-x, no mesmo endereço",
    width: 1600,
    height: 1067,
  },
} satisfies Record<string, Omit<Photo, "src">>;

export function fotoDa(nome: keyof typeof FOTOS): Photo {
  return { src: `/images/clinica/${nome}.jpg`, ...FOTOS[nome] };
}

/**
 * A galeria de `/consultorio`, em fileiras de em pé, deitada, em pé. É essa
 * ordem que deixa as fileiras com a mesma altura e sem buraco no fim; ver
 * `components/ui/Triptico.tsx`.
 */
export const galeria: Photo[] = [
  fotoDa("entrada"),
  fotoDa("sala-de-espera"),
  fotoDa("recepcao-clinica"),
  fotoDa("consultorio-porta"),
  fotoDa("estrutura-diagnostico"),
  fotoDa("sala-de-atendimento"),
];

/** URLs absolutas, para o sitemap de imagens e o Schema. */
export function galleryImageUrls(): string[] {
  return [fotoDa("fachada"), ...galeria].map((p) => `${site.url}${p.src}`);
}
