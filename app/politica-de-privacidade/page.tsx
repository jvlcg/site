import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { TextoLegal, type SecaoLegal } from "@/components/ui/TextoLegal";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description:
    "Como este site trata dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (LGPD) e o sigilo médico.",
  alternates: { canonical: "/politica-de-privacidade" },
  robots: { index: false, follow: true },
};

const Email = () => <a href={`mailto:${site.email}`}>{site.email}</a>;

/*
  Cada afirmação aqui descreve o que o código faz. Função nova que grave,
  envie ou mostre dado de alguém precisa entrar neste texto no mesmo PR; foi
  por falta disso que esta página já disse que o site não guardava o progresso
  dos cursos quando ele já guardava.

  Onde conferir: `GoogleAnalytics.tsx` e `ConsentimentoCookies.tsx` (medição),
  `lib/cadastro.ts`, `lib/avisos-email.ts`, `lib/assinaturas.ts`,
  `lib/aluno.ts`, `lib/pontos.ts`, `lib/interacoes.ts` e `app/api/chat`.
*/
const secoes: SecaoLegal[] = [
  {
    id: "quem-somos",
    titulo: "Quem somos",
    texto: (
      <p>
        Este site pertence ao {site.name}, médico, {site.crm}, com atendimento na{" "}
        {site.address.clinic}, {site.address.street}, {site.address.cityLine}, e por
        telemedicina. Dúvidas e pedidos sobre dados pessoais podem ser enviados para{" "}
        <Email />.
      </p>
    ),
  },
  {
    id: "dados-recebidos",
    titulo: "Quando o site recebe dados seus",
    texto: (
      <>
        <p>
          <strong>Ler o site não exige cadastro, e nenhuma página pede dados de saúde.</strong>{" "}
          Dados seus só chegam aqui quando você escolhe usar uma destas funções:
        </p>
        <ul>
          <li>
            <a href="#avisos">avisos de conteúdo novo</a> no navegador
          </li>
          <li>
            <a href="#cadastro">cadastro de pacientes</a>
          </li>
          <li>
            <a href="#conta">conta dos cursos</a>
          </li>
          <li>
            <a href="#comentarios">reações e comentários</a> nos artigos
          </li>
          <li>
            <a href="#assistente">assistente virtual</a>
          </li>
        </ul>
        <p>
          Os botões de agendamento abrem o WhatsApp, que segue a própria política de
          privacidade. O que você conta na consulta fica registrado em prontuário médico,
          protegido por sigilo profissional.
        </p>
      </>
    ),
  },
  {
    id: "medicao",
    titulo: "Cookies e medição de audiência",
    texto: (
      <>
        <p>
          O site guarda no seu navegador o que precisa para funcionar: a escolha de tema claro
          ou escuro, a do som, a sessão de quem entrou na conta dos cursos, um código aleatório
          que evita contar duas vezes a sua reação a um artigo e, por 30 dias, o código de quem
          indicou o site, se você chegou por um link de indicação.
        </p>
        <p>
          Para saber quantas pessoas visitam cada página e se o site carrega rápido, usamos a
          medição da Vercel, empresa que hospeda o site. Ela <strong>não usa cookies</strong> e
          registra dados agregados: página acessada, origem do acesso, tipo de aparelho, país e
          tempo de carregamento.
        </p>
        <p>
          O <strong>Google Analytics só é carregado se você tocar em “Aceitar”</strong> no aviso
          da primeira visita. Ele grava um cookie no seu navegador e registra páginas acessadas,
          origem do acesso, tipo de aparelho, localização aproximada e duração da visita. A
          Google pode tratar esses dados fora do Brasil. A base legal é o seu consentimento
          (art. 7º, I, da LGPD).
        </p>
        <p>
          Com o Analytics aceito, o toque nos botões de agendamento também é contado. Essa
          contagem serve para o consultório saber se os anúncios que faz no Google trazem
          contatos. A conversa do WhatsApp não é registrada.
        </p>
        <p>
          Para mudar de ideia, use a opção <strong>“Medição de audiência”</strong> no rodapé de
          qualquer página. Quando ela é desativada, o site deixa de carregar o Analytics. Os
          cookies já gravados podem ser apagados nas configurações do navegador.
        </p>
        <p>Nenhum dado de navegação é vendido.</p>
      </>
    ),
  },
  {
    id: "outros-servicos",
    titulo: "Conteúdo de outros serviços",
    texto: (
      <>
        <p>
          Algumas páginas mostram conteúdo de outras empresas. Ao carregá-lo, o seu navegador se
          comunica com elas, que podem registrar o acesso conforme a própria política:
        </p>
        <ul>
          <li>
            <strong>Google Maps</strong>, no mapa das páginas Consultório e Contato
          </li>
          <li>
            <strong>YouTube</strong>, nas aulas em vídeo, e só depois que você toca para assistir
          </li>
          <li>
            <strong>Google</strong>, no botão de entrar com a conta do Google, e só depois que
            você toca nele
          </li>
          <li>
            <strong>Soro</strong> (app.trysoro.com), na página Novidades
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "assistente",
    titulo: "Assistente virtual",
    texto: (
      <p>
        O assistente responde a dúvidas sobre o consultório de forma automática. Para escrever as
        respostas, as mensagens da conversa podem ser enviadas à Anthropic, empresa de
        inteligência artificial que fica fora do Brasil. O site não guarda a conversa. Não
        escreva nela dados pessoais nem informações sobre a sua saúde.
      </p>
    ),
  },
  {
    id: "avisos",
    titulo: "Avisos de conteúdo novo",
    texto: (
      <>
        <p>
          No blog existe a opção de receber um aviso quando sair conteúdo novo. Ela só é ativada
          se você tocar no botão e autorizar no navegador; o site não pede essa permissão
          sozinho.
        </p>
        <p>
          Guardamos apenas o <strong>endereço de entrega criado pelo seu navegador</strong>, um
          identificador do aparelho, e as chaves que permitem entregar a mensagem. Nome, e-mail,
          telefone e endereço IP não são guardados, e esse endereço não é ligado a cadastro,
          prontuário ou atendimento.
        </p>
        <p>
          Os avisos tratam só de artigos novos e de comunicados do consultório, como mudança de
          horário. Nunca de publicidade, de promoção ou do seu atendimento. A base legal é o seu
          consentimento (art. 7º, I, da LGPD).
        </p>
        <p>
          Para cancelar, use “Não quero mais receber”, no mesmo lugar em que você ativou, ou
          bloqueie as notificações do site no navegador. O cancelamento apaga o endereço da
          lista. Endereços que deixam de existir são removidos na primeira tentativa de entrega.
        </p>
      </>
    ),
  },
  {
    id: "cadastro",
    titulo: "Cadastro de pacientes",
    texto: (
      <>
        <p>
          A página Cadastro é opcional e recebe nome completo, e-mail, telefone, CPF, data de
          nascimento, cidade, como você chegou ao consultório e, se quiser, uma observação. A
          finalidade é <strong>permitir que o consultório entre em contato com você e mantenha
          o seu cadastro organizado</strong>. A base legal é o seu consentimento, dado no envio
          (art. 7º, I, da LGPD).
        </p>
        <p>
          <strong>Os dados são gravados criptografados</strong> (AES-256-GCM). Quem tiver acesso
          ao banco, inclusive o provedor de hospedagem, vê apenas blocos ilegíveis; a chave fica
          separada dos dados. As fichas são abertas em uma área protegida por senha, usada
          exclusivamente pelo Dr. José Victor.
        </p>
        <p>
          O cadastro <strong>não é atendimento médico</strong>. Não descreva sintomas nem envie
          resultados de exames por ele. Os dados não são vendidos, compartilhados nem usados para
          publicidade.
        </p>
        <p>
          Depois do envio, você recebe um e-mail de confirmação. O serviço que entrega os e-mails
          do site é a Resend.
        </p>
        <p>
          Quem se cadastra também ganha pontos na <a href="#conta">conta dos cursos</a>. Para
          isso o site registra, fora da ficha, o seu nome, o seu e-mail e que o cadastro foi
          feito. Se você chegou por um link de indicação, quem indicou ganha pontos, mas não fica
          sabendo quem se cadastrou.
        </p>
        <h3>Avisos por e-mail</h3>
        <p>
          No formulário há uma caixa separada, que começa desmarcada, para receber por e-mail um
          aviso quando sair artigo novo ou comunicado do consultório. É um consentimento próprio:
          você pode se cadastrar sem marcá-la e pode sair da lista sem perder o cadastro. A lista
          guarda só o e-mail e o primeiro nome, cifrados com uma chave diferente da usada nas
          fichas. Todo e-mail traz o link para sair.
        </p>
        <h3>Preencher com a conta do Google</h3>
        <p>
          O botão do Google é opcional. Ele preenche o nome e o e-mail e confirma que o endereço
          é seu. O consultório não recebe acesso à sua conta, e o site guarda apenas a marca de
          que o e-mail foi confirmado.
        </p>
        <p>
          <strong>Ao tocar nesse botão, o Google fica sabendo que você se cadastrou no site de um
          consultório médico.</strong> É um dado que permite dedução sobre saúde, e a LGPD o
          trata como sensível (art. 5º, II). Por isso o aviso aparece na tela antes do botão.
          Quem preenche os campos à mão não é informado ao Google, e o cadastro é o mesmo.
        </p>
      </>
    ),
  },
  {
    id: "conta",
    titulo: "Conta dos cursos",
    texto: (
      <>
        <p>
          Para os cursos com conta, o site guarda <strong>nome e e-mail</strong>, a data em que o
          acesso foi liberado, as aulas que você marcou como assistidas e os seus pontos, com o
          histórico do que os gerou. A entrada é feita com a sua conta do Google, e o site nunca
          vê nem guarda a senha dela.
        </p>
        <p>
          <strong>A conta dos cursos não dá acesso a nenhum dado clínico.</strong> Ela é separada
          da ficha de paciente, com sessão e registros próprios: entrar como aluno não abre a
          ficha de ninguém, inclusive a sua.
        </p>
        <p>
          Os cursos abertos não exigem conta. Quem assiste sem entrar não é identificado.
        </p>
        <p>
          A base legal é a execução do contrato (art. 7º, V, da LGPD). Para apagar a conta,
          escreva para <Email />. A exclusão é definitiva e encerra o acesso aos cursos. As
          condições de uso estão nos <Link href="/termos-dos-cursos">termos dos cursos</Link>.
        </p>
      </>
    ),
  },
  {
    id: "comentarios",
    titulo: "Reações e comentários",
    texto: (
      <p>
        Reagir ou comentar em um artigo funciona com conta ou sem conta. O comentário guarda o
        texto, o nome que você escolher escrever e se havia uma conta aberta. Na página aparecem
        só o texto, o nome escrito e a data, depois de aprovados pelo consultório. Como ele é
        público, não conte o seu caso de saúde ali. Para apagar um comentário, escreva para{" "}
        <Email />.
      </p>
    ),
  },
  {
    id: "doacoes",
    titulo: "Doações por PIX",
    texto: (
      <p>
        O código PIX das aulas gratuitas é gerado no próprio site, sem intermediário.{" "}
        <strong>O site não recebe nem registra informação sobre quem doou.</strong> A transação
        acontece entre o seu banco e o do destinatário, e aparece no extrato dos dois, como
        qualquer PIX.
      </p>
    ),
  },
  {
    id: "atendimento",
    titulo: "Dados do atendimento médico",
    texto: (
      <p>
        No atendimento, os dados pessoais são tratados para a tutela da saúde (art. 11, II, “f”,
        da LGPD) e para o cumprimento de obrigação legal, o que inclui a guarda do prontuário
        conforme as normas do Conselho Federal de Medicina.
      </p>
    ),
  },
  {
    id: "direitos",
    titulo: "Seus direitos",
    texto: (
      <p>
        Você pode pedir a confirmação de que tratamos dados seus, o acesso a eles, a correção, a
        exclusão e os demais direitos previstos na LGPD pelo e-mail <Email />. Pedidos sobre
        prontuário seguem também as normas de guarda e acesso a documentos de saúde. Se a
        resposta não resolver, você pode procurar a Autoridade Nacional de Proteção de Dados
        (ANPD).
      </p>
    ),
  },
  {
    id: "atualizacoes",
    titulo: "Atualizações",
    texto: (
      <p>
        Esta política é revista quando a lei ou o funcionamento do site muda. A versão que vale é
        a desta página.
      </p>
    ),
  },
];

export default function PrivacidadePage() {
  return (
    <>
      <PageHero
        compacto
        title="Política de privacidade"
        lede="Como este site e o consultório tratam os seus dados pessoais, conforme a LGPD (Lei nº 13.709/2018) e o sigilo médico."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Política de privacidade", path: "/politica-de-privacidade" },
        ]}
      />
      <TextoLegal secoes={secoes} atualizado="dezembro de 2026" />
    </>
  );
}
