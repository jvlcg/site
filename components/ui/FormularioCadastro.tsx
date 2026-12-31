"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { digitosDoTelefone, validarFicha } from "@/lib/cadastro-regras";
import { whatsappLink } from "@/lib/site-config";
import { EntrarComGoogle } from "./EntrarComGoogle";

/**
 * Formulário do cadastro de pacientes.
 *
 * A conferência roda nos dois lados com as mesmas regras
 * (`lib/cadastro-regras.ts`). Aqui ela aponta o erro na hora, sem gastar uma
 * das poucas tentativas que o servidor aceita por minuto. A que vale é a dele.
 *
 * **Nada é enviado antes de a página terminar de carregar.** Num celular
 * lento, tocar em "Enviar" antes disso mandava o formulário pelo jeito antigo
 * do navegador, que escrevia nome, CPF e telefone no endereço da página. O
 * botão começa desligado, o que também desliga o Enter, e o `method="post"`
 * garante que os dados não vão para o endereço em caso nenhum.
 */

type Campo = {
  nome: keyof typeof VAZIO;
  rotulo: string;
  tipo?: string;
  dica?: string;
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email" | "numeric";
};

const VAZIO = {
  nome: "",
  email: "",
  telefone: "",
  cpf: "",
  nascimento: "",
  cidade: "",
  origem: "",
  observacao: "",
};

const CAMPOS: Campo[] = [
  { nome: "nome", rotulo: "Nome completo", autoComplete: "name" },
  { nome: "email", rotulo: "E-mail", tipo: "email", autoComplete: "email", inputMode: "email" },
  {
    nome: "telefone",
    rotulo: "Telefone com DDD",
    tipo: "tel",
    autoComplete: "tel",
    inputMode: "tel",
    dica: "De preferência, o do WhatsApp",
  },
  { nome: "cpf", rotulo: "CPF", inputMode: "numeric", dica: "Vai no prontuário e nos recibos" },
  { nome: "nascimento", rotulo: "Data de nascimento", tipo: "date", autoComplete: "bday" },
  { nome: "cidade", rotulo: "Cidade onde mora", autoComplete: "address-level2" },
];

const DICA_DA_MENSAGEM = "Sintomas e exames são assunto da consulta. Não escreva sobre eles aqui.";

const ROTULO = "mb-2 block font-medium";

const ORIGENS = [
  "Indicação de outro paciente",
  "Indicação de outro médico",
  "Instagram",
  "Google",
  "Já sou paciente",
  "Outro",
];

/** Máscaras que só formatam o que a pessoa digita — não bloqueiam a digitação. */
function mascarar(campo: string, valor: string): string {
  const d = valor.replace(/\D/g, "");
  if (campo === "cpf") {
    return d
      .slice(0, 11)
      .replace(/^(\d{3})(\d)/, "$1.$2")
      .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d{1,2})$/, ".$1-$2");
  }
  if (campo === "telefone") {
    const n = digitosDoTelefone(valor).slice(0, 11);
    if (n.length <= 10) return n.replace(/^(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3").replace(/[-\s()]*$/, "");
    return n.replace(/^(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3").replace(/-$/, "");
  }
  return valor;
}

/** `avisos`: a lista de e-mails está ligada, e dá para oferecer a inscrição. */
export function FormularioCadastro({ avisos }: { avisos: boolean }) {
  const [dados, setDados] = useState({ ...VAZIO });
  const [aceito, setAceito] = useState(false);
  const { resolvedTheme } = useTheme();
  /**
   * O token do Google, quando a pessoa optou por preencher com ele.
   *
   * Fica em estado à parte, e não junto de `dados`, porque não é campo de
   * formulário: ninguém digita e ninguém edita. Viaja junto do envio só para
   * o servidor poder confirmar que o e-mail é mesmo dela.
   */
  const [credencialGoogle, setCredencialGoogle] = useState("");
  // começa desmarcado de propósito: consentimento pré-marcado não é
  // consentimento — a pessoa tem de escolher receber
  const [querAvisos, setQuerAvisos] = useState(false);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [estado, setEstado] = useState<"parado" | "enviando" | "pronto">("parado");
  const [falha, setFalha] = useState("");
  const [carregou, setCarregou] = useState(false);
  const formulario = useRef<HTMLFormElement>(null);
  const recebido = useRef<HTMLHeadingElement>(null);

  /*
    Quem começou a digitar antes de a página terminar de carregar não perde o
    que escreveu: os campos já têm o texto, e o estado ainda não sabia dele.
  */
  useEffect(() => {
    const digitado = new FormData(formulario.current!);
    setDados((d) => {
      const novo = { ...d };
      for (const campo of Object.keys(VAZIO) as (keyof typeof VAZIO)[]) {
        const valor = digitado.get(campo);
        if (!d[campo] && typeof valor === "string") novo[campo] = mascarar(campo, valor);
      }
      return novo;
    });
    setCarregou(true);
  }, []);

  /*
    O formulário é alto e o aviso de recebido é curto: sem isto, quem enviava
    ficava parado no meio da página seguinte, sem ver a confirmação.
  */
  useEffect(() => {
    if (estado !== "pronto") return;
    recebido.current?.focus({ preventScroll: true });
    recebido.current?.scrollIntoView({ block: "center" });
  }, [estado]);

  const mudar = (campo: string, valor: string) => {
    setDados((d) => ({ ...d, [campo]: mascarar(campo, valor) }));
    setErros((e) => (e[campo] ? { ...e, [campo]: "" } : e));
  };

  /** Mostra os erros e leva o foco para o primeiro campo com problema. */
  function apontar(encontrados: Record<string, string>) {
    setErros(encontrados);
    document.getElementById(`campo-${Object.keys(encontrados)[0]}`)?.focus();
  }

  async function enviar(evento: React.FormEvent) {
    evento.preventDefault();
    if (estado === "enviando") return;
    setFalha("");
    const conferido = validarFicha({ ...dados, consentimento: aceito });
    if ("erros" in conferido) return apontar(conferido.erros);

    setEstado("enviando");
    try {
      const resposta = await fetch("/api/cadastro", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...dados,
          consentimento: aceito,
          avisosEmail: querAvisos,
          credencialGoogle: credencialGoogle || undefined,
        }),
      });
      const corpo = await resposta.json().catch(() => ({}));

      if (resposta.ok) return setEstado("pronto");
      setEstado("parado");
      if (corpo.erros) return apontar(corpo.erros);
      setFalha(
        resposta.status === 429
          ? "Foram muitas tentativas seguidas. Espere alguns minutos e tente de novo."
          : "O cadastro está fora do ar agora. Tente de novo mais tarde."
      );
    } catch {
      setFalha("Sem conexão com o servidor. Tente de novo.");
      setEstado("parado");
    }
  }

  if (estado === "pronto") {
    return (
      <div className="border-y hairline py-10">
        <h2 ref={recebido} tabIndex={-1} className="font-display text-3xl font-medium outline-none">
          Cadastro recebido, {dados.nome.trim().split(" ")[0]}.
        </h2>
        <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted">
          Seus dados estão guardados com criptografia. Para marcar consulta, fale com a secretaria
          pelo WhatsApp.
        </p>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7">
          Agendar consulta
        </a>
      </div>
    );
  }

  /** O que liga o campo à mensagem de erro dele, ou à dica. */
  const ligar = (campo: string, dica?: string) => ({
    "aria-invalid": Boolean(erros[campo]),
    "aria-describedby": erros[campo] || dica ? `apoio-${campo}` : undefined,
  });

  /** Abaixo do campo: o erro, quando existe, ou a dica. */
  const apoio = (campo: string, dica?: string) =>
    erros[campo] ? (
      <p id={`apoio-${campo}`} className="texto-erro mt-1.5 text-sm">
        {erros[campo]}
      </p>
    ) : dica ? (
      <p id={`apoio-${campo}`} className="mt-1.5 text-sm text-faint">
        {dica}
      </p>
    ) : null;

  return (
    <form ref={formulario} method="post" onSubmit={enviar} noValidate>
      <noscript>
        <p className="mb-8 border-b hairline pb-8 text-lg leading-relaxed">
          O cadastro precisa de JavaScript, que está desligado neste navegador. Fale com a
          secretaria{" "}
          <a href={whatsappLink()} className="text-[var(--accent)] underline underline-offset-4">
            pelo WhatsApp
          </a>
          .
        </p>
      </noscript>

      {/*
        O atalho do Google vem antes dos campos, que é onde ele serve para
        alguma coisa: depois de a pessoa já ter digitado o nome e o e-mail,
        preencher os dois automaticamente não economiza nada.
      */}
      <div className="mb-8 border-b hairline pb-8">
        <EntrarComGoogle
          uso="cadastro"
          escuro={resolvedTheme === "dark"}
          aoIdentificar={({ nome, email, credencial }) => {
            setCredencialGoogle(credencial);
            setDados((d) => ({
              ...d,
              // o que a pessoa já tinha digitado tem precedência: se ela
              // corrigiu o nome à mão antes de clicar, sobrescrever seria
              // desfazer o trabalho dela na frente dos olhos
              nome: d.nome || nome,
              email: d.email || email,
            }));
            setErros((e) => ({ ...e, nome: "", email: "" }));
          }}
        />
      </div>

      <p className="mb-6 text-muted">Só a mensagem do fim é opcional.</p>

      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {CAMPOS.map((campo) => (
          <div key={campo.nome} className={campo.nome === "nome" ? "sm:col-span-2" : ""}>
            <label htmlFor={`campo-${campo.nome}`} className={ROTULO}>
              {campo.rotulo}
            </label>
            <input
              id={`campo-${campo.nome}`}
              name={campo.nome}
              type={campo.tipo ?? "text"}
              inputMode={campo.inputMode}
              autoComplete={campo.autoComplete}
              value={dados[campo.nome]}
              onChange={(e) => mudar(campo.nome, e.target.value)}
              required
              {...ligar(campo.nome, campo.dica)}
              className="campo"
            />
            {apoio(campo.nome, campo.dica)}
          </div>
        ))}

        {/* ao lado da cidade: com ela sozinha na linha, sobrava meia coluna vazia */}
        <div>
          <label htmlFor="campo-origem" className={ROTULO}>
            Como conheceu o consultório
          </label>
          <select
            id="campo-origem"
            name="origem"
            value={dados.origem}
            onChange={(e) => mudar("origem", e.target.value)}
            required
            {...ligar("origem")}
            className="campo"
          >
            <option value="">Selecione</option>
            {ORIGENS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {apoio("origem")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="campo-observacao" className={ROTULO}>
            Mensagem (opcional)
          </label>
          <textarea
            id="campo-observacao"
            name="observacao"
            rows={3}
            maxLength={500}
            value={dados.observacao}
            onChange={(e) => mudar("observacao", e.target.value)}
            {...ligar("observacao", DICA_DA_MENSAGEM)}
            className="campo resize-y"
          />
          {apoio("observacao", DICA_DA_MENSAGEM)}
        </div>
      </div>

      <label className="mt-7 flex cursor-pointer items-start gap-3 leading-relaxed text-muted">
        <input
          id="campo-consentimento"
          type="checkbox"
          checked={aceito}
          onChange={(e) => {
            setAceito(e.target.checked);
            setErros((atual) => ({ ...atual, consentimento: "" }));
          }}
          required
          {...ligar("consentimento")}
          className="mt-1 h-5 w-5 shrink-0 accent-[var(--accent)]"
        />
        <span>
          Autorizo o uso destes dados para que o consultório entre em contato comigo e mantenha
          meu cadastro, conforme a{" "}
          {/* em outra aba: sair daqui apagaria o que já foi preenchido */}
          <a
            href="/politica-de-privacidade#cadastro"
            target="_blank"
            rel="noopener"
            className="underline underline-offset-2"
          >
            política de privacidade
          </a>
          . Posso pedir a exclusão a qualquer momento.
        </span>
      </label>
      {apoio("consentimento")}

      {avisos && (
        <label className="mt-4 flex cursor-pointer items-start gap-3 leading-relaxed text-muted">
          <input
            type="checkbox"
            checked={querAvisos}
            onChange={(e) => setQuerAvisos(e.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 accent-[var(--accent)]"
          />
          <span>
            Quero receber por e-mail os artigos novos e os comunicados do consultório. Todo e-mail
            traz o link para sair da lista.
          </span>
        </label>
      )}

      {falha && (
        <p role="alert" className="texto-erro mt-5">
          {falha} Se preferir, fale com a secretaria{" "}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            pelo WhatsApp
          </a>
          .
        </p>
      )}

      {/* `aria-disabled` durante o envio: desligar de verdade tiraria o foco daqui */}
      <button
        type="submit"
        disabled={!carregou}
        aria-disabled={estado === "enviando"}
        className="btn-primary mt-7 w-full sm:w-auto"
      >
        {estado === "enviando" ? "Enviando…" : "Enviar cadastro"}
      </button>

      <p className="mt-5 text-sm leading-relaxed text-faint">
        Os dados são gravados com criptografia e só o Dr. José Victor abre as fichas. Não são
        vendidos, compartilhados nem usados para publicidade.
      </p>
    </form>
  );
}
