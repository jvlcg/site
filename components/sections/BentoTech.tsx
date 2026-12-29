import { SectionHeading } from "@/components/ui/SectionHeading";

const itens = [
  {
    title: "Prontuário eletrônico",
    text: "Sua história fica registrada e protegida por sigilo médico. No retorno, a conversa continua de onde parou.",
  },
  {
    title: "Receita digital",
    text: "Receitas e laudos assinados com certificado ICP-Brasil, aceitos em farmácias de todo o país.",
  },
  {
    title: "Condutas com base em diretrizes",
    text: "Cada orientação parte de diretrizes e estudos atuais, explicados em linguagem comum.",
  },
  {
    title: "Consulta por vídeo",
    text: "Boa parte das dúvidas se resolve sem deslocamento. Se o caso pedir exame físico, você é orientado a vir ao consultório.",
  },
];

/**
 * O que o paciente encontra de prático.
 *
 * Era um mosaico de cartões de tamanhos diferentes com ícone em cada um — e o
 * maior deles quase vazio. São quatro fatos do mesmo peso, então viraram uma
 * lista de quatro fatos do mesmo peso.
 */
export function BentoTech() {
  return (
    <section className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
      <SectionHeading title="Na prática" />
      <dl className="mt-10 grid border-t hairline sm:grid-cols-2 sm:gap-x-16">
        {itens.map((t) => (
          <div key={t.title} className="border-b hairline py-7">
            <dt className="font-display text-2xl font-medium">{t.title}</dt>
            <dd className="mt-2 leading-relaxed text-muted">{t.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
