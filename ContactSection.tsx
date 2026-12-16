import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { buildWhatsappUrl, siteConfig } from "@/config/siteConfig";
import { SERVICES } from "@/data/agencyData";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { cn } from "@/utils/cn";

interface ContactSectionProps {
  preselectedService?: string;
}

interface FormValues {
  name: string;
  company: string;
  contact: string;
  segment: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success" }
  | { state: "unconfigured" }
  | { state: "error"; message: string };

const INITIAL_VALUES: FormValues = {
  name: "",
  company: "",
  contact: "",
  segment: "",
  service: "",
  message: "",
};

function isValidPhone(value: string): boolean {
  const digits = value.trim().replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Informe seu nome completo.";
  }
  if (values.company.trim().length < 2) {
    errors.company = "Informe o nome da empresa.";
  }
  if (!isValidPhone(values.contact)) {
    errors.contact = "Informe um número de WhatsApp válido com DDD.";
  }
  if (values.segment.trim().length < 2) {
    errors.segment = "Informe o segmento empresarial.";
  }
  if (!values.service) {
    errors.service = "Selecione o serviço desejado.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Descreva brevemente seu objetivo (mínimo de 10 caracteres).";
  }
  return errors;
}

function formatProposalSummary(values: FormValues): string {
  return [
    "Solicitação de Proposta — DR. MARKETING",
    `Nome: ${values.name.trim()}`,
    `Empresa: ${values.company.trim()}`,
    `WhatsApp: ${values.contact.trim()}`,
    `Segmento: ${values.segment.trim()}`,
    `Serviço desejado: ${values.service}`,
    `Mensagem: ${values.message.trim()}`,
  ].join("\n");
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });
  const [copied, setCopied] = useState(false);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService]);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const nextErrors = validate({ ...values, [field]: value });
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
    if (status.state !== "idle") {
      setStatus({ state: "idle" });
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validate(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const allTouched: Record<keyof FormValues, boolean> = {
      name: true,
      company: true,
      contact: true,
      segment: true,
      service: true,
      message: true,
    };
    setTouched(allTouched);

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Não simular envio bem-sucedido caso não haja integração real configurada.
    if (!siteConfig.hasFormIntegration) {
      setStatus({ state: "unconfigured" });
      return;
    }

    setStatus({ state: "submitting" });
    try {
      const response = await fetch(siteConfig.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          nome: values.name.trim(),
          empresa: values.company.trim(),
          whatsapp: values.contact.trim(),
          segmento: values.segment.trim(),
          servico: values.service,
          mensagem: values.message.trim(),
          origem: "Site Institucional — DR. MARKETING",
        }),
      });

      if (!response.ok) {
        throw new Error(`Falha no envio (código ${response.status}).`);
      }

      setStatus({ state: "success" });
      setValues(INITIAL_VALUES);
      setTouched({});
      setErrors({});
    } catch (err) {
      const isHttpError = err instanceof Error && err.message.startsWith("Falha no envio");
      setStatus({
        state: "error",
        message: isHttpError
          ? `${err.message} Verifique sua conexão ou utilize outro canal de contato.`
          : "Falha de conexão ao tentar enviar. Verifique sua internet ou utilize outro canal de contato.",
      });
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formatProposalSummary(values));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const defaultWhatsappUrl = buildWhatsappUrl();
  const proposalWhatsappUrl = buildWhatsappUrl(formatProposalSummary(values));

  const inputBase =
    "w-full border bg-[#0A1F44]/60 px-4 py-3.5 text-sm text-white placeholder:text-[#D9E0E9]/40 transition-colors duration-200 focus:border-white focus:bg-[#0A1F44] focus:outline-none";

  return (
    <section
      id="contato"
      className="relative scroll-mt-20 overflow-hidden bg-[#0A1F44] py-24 text-white sm:py-32 lg:py-36"
    >
      {/* Camadas arquitetônicas sutis */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 navy-texture" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-navy-grid opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-36 w-36 bg-silver-dots opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Coluna esquerda — Mensagem de encerramento e botão do WhatsApp */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <Reveal>
                <SectionEyebrow number="07" label="Contato e Proposta" tone="light" />
              </Reveal>
              <Reveal delay={80}>
                <h2 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.85rem]">
                  Sua próxima evolução começa aqui.
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-6 max-w-md text-base leading-[1.75] text-[#D9E0E9]">
                  Conte-nos um pouco sobre sua empresa e descubra como podemos desenvolver soluções
                  digitais alinhadas aos seus objetivos.
                </p>
              </Reveal>
            </div>

            <Reveal delay={200}>
              <div className="mt-12 border-t border-[#D9E0E9]/18 pt-8">
                <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-[#D9E0E9]/65">
                  Atendimento direto
                </span>
                <p className="mt-2 text-sm leading-relaxed text-[#D9E0E9]/85">
                  Prefere iniciar a conversa de forma objetiva? Utilize nosso canal pelo WhatsApp.
                </p>

                <div className="mt-5">
                  {defaultWhatsappUrl ? (
                    <a
                      href={defaultWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 border border-[#D9E0E9]/35 bg-white/[0.04] px-6 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#0A1F44]"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                      <span>Falar pelo WhatsApp</span>
                    </a>
                  ) : (
                    <div>
                      <button
                        type="button"
                        onClick={() => setWhatsappNotice((prev) => !prev)}
                        className="inline-flex cursor-pointer items-center gap-2.5 border border-[#D9E0E9]/35 bg-white/[0.04] px-6 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-white hover:bg-white/[0.08]"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                        <span>Falar pelo WhatsApp</span>
                      </button>
                      {whatsappNotice && (
                        <p
                          role="status"
                          className="mt-3 max-w-sm border-l border-[#D9E0E9]/40 pl-3 text-xs leading-relaxed text-[#D9E0E9]/80"
                        >
                          Canal de WhatsApp pronto para integração. Defina o número oficial em{" "}
                          <code className="font-mono text-[0.7rem] text-white">
                            VITE_WHATSAPP_NUMBER
                          </code>{" "}
                          para ativar o redirecionamento direto.
                        </p>
                      )}
                    </div>
                  )}
                </div>

              </div>
            </Reveal>
          </div>

          {/* Coluna direita — Formulário de solicitação de proposta */}
          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <div className="relative border border-[#D9E0E9]/20 bg-[#0D2550]/75 p-7 sm:p-10 lg:p-12">
                {/* Detalhes de registro nos cantos */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-px -top-px h-4 w-4 border-l border-t border-[#D9E0E9]/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b border-r border-[#D9E0E9]/60"
                />

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Nome */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#D9E0E9]"
                      >
                        Nome *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        onBlur={() => handleBlur("name")}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        placeholder="Seu nome completo"
                        className={cn(
                          inputBase,
                          errors.name ? "border-red-300/70" : "border-[#D9E0E9]/22"
                        )}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-red-200">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Nome da empresa */}
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#D9E0E9]"
                      >
                        Nome da empresa *
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        required
                        value={values.company}
                        onChange={(e) => handleChange("company", e.target.value)}
                        onBlur={() => handleBlur("company")}
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={errors.company ? "contact-company-error" : undefined}
                        placeholder="Empresa ou marca"
                        className={cn(
                          inputBase,
                          errors.company ? "border-red-300/70" : "border-[#D9E0E9]/22"
                        )}
                      />
                      {errors.company && (
                        <p id="contact-company-error" className="mt-1.5 text-xs text-red-200">
                          {errors.company}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* WhatsApp */}
                    <div>
                      <label
                        htmlFor="contact-channel"
                        className="mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#D9E0E9]"
                      >
                        WhatsApp *
                      </label>
                      <input
                        id="contact-channel"
                        name="whatsapp"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={values.contact}
                        onChange={(e) => handleChange("contact", e.target.value)}
                        onBlur={() => handleBlur("contact")}
                        aria-invalid={Boolean(errors.contact)}
                        aria-describedby={errors.contact ? "contact-channel-error" : undefined}
                        placeholder="(00) 00000-0000"
                        className={cn(
                          inputBase,
                          errors.contact ? "border-red-300/70" : "border-[#D9E0E9]/22"
                        )}
                      />
                      {errors.contact && (
                        <p id="contact-channel-error" className="mt-1.5 text-xs text-red-200">
                          {errors.contact}
                        </p>
                      )}
                    </div>

                    {/* Segmento empresarial */}
                    <div>
                      <label
                        htmlFor="contact-segment"
                        className="mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#D9E0E9]"
                      >
                        Segmento empresarial *
                      </label>
                      <input
                        id="contact-segment"
                        name="segment"
                        type="text"
                        required
                        value={values.segment}
                        onChange={(e) => handleChange("segment", e.target.value)}
                        onBlur={() => handleBlur("segment")}
                        aria-invalid={Boolean(errors.segment)}
                        aria-describedby={errors.segment ? "contact-segment-error" : undefined}
                        placeholder="Ex.: Saúde, Imobiliário, Engenharia"
                        className={cn(
                          inputBase,
                          errors.segment ? "border-red-300/70" : "border-[#D9E0E9]/22"
                        )}
                      />
                      {errors.segment && (
                        <p id="contact-segment-error" className="mt-1.5 text-xs text-red-200">
                          {errors.segment}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Serviço desejado */}
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#D9E0E9]"
                    >
                      Serviço desejado *
                    </label>
                    <div className="relative">
                      <select
                        id="contact-service"
                        name="service"
                        required
                        value={values.service}
                        onChange={(e) => handleChange("service", e.target.value)}
                        onBlur={() => handleBlur("service")}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? "contact-service-error" : undefined}
                        className={cn(
                          inputBase,
                          "appearance-none cursor-pointer pr-10",
                          !values.service && "text-[#D9E0E9]/45",
                          errors.service ? "border-red-300/70" : "border-[#D9E0E9]/22"
                        )}
                      >
                        <option value="" className="bg-[#0A1F44] text-[#D9E0E9]">
                          Selecione uma solução
                        </option>
                        {SERVICES.map((service) => (
                          <option
                            key={service.id}
                            value={service.title}
                            className="bg-[#0A1F44] text-white"
                          >
                            {service.title}
                          </option>
                        ))}
                        <option
                          value="Projeto completo / Múltiplas soluções"
                          className="bg-[#0A1F44] text-white"
                        >
                          Projeto completo / Múltiplas soluções
                        </option>
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D9E0E9]/70"
                        strokeWidth={1.6}
                      />
                    </div>
                    {errors.service && (
                      <p id="contact-service-error" className="mt-1.5 text-xs text-red-200">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  {/* Mensagem */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#D9E0E9]"
                    >
                      Mensagem *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      onBlur={() => handleBlur("message")}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      placeholder="Compartilhe brevemente o contexto da sua empresa e os objetivos do projeto."
                      className={cn(
                        inputBase,
                        "resize-y min-h-[118px]",
                        errors.message ? "border-red-300/70" : "border-[#D9E0E9]/22"
                      )}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-red-200">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Botão de envio */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status.state === "submitting"}
                      className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-white px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-[#0A1F44] transition-all duration-300 hover:bg-[#F2F4F7] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                    >
                      {status.state === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Enviando solicitação...</span>
                        </>
                      ) : (
                        <>
                          <span>Solicitar uma proposta</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                            strokeWidth={2}
                          />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Estados reais de retorno — nunca simula envio bem-sucedido */}
                  {status.state === "success" && (
                    <div
                      role="status"
                      className="flex items-start gap-3 border border-emerald-300/40 bg-emerald-950/30 p-4 text-sm text-emerald-100"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                      <div>
                        <p className="font-semibold text-white">Solicitação enviada com sucesso.</p>
                        <p className="mt-1 text-xs leading-relaxed text-emerald-100/90">
                          Recebemos os dados da sua empresa e retornaremos pelo WhatsApp informado.
                        </p>
                      </div>
                    </div>
                  )}

                  {status.state === "error" && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 border border-red-300/40 bg-red-950/30 p-4 text-sm text-red-100"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
                      <div>
                        <p className="font-semibold text-white">Não foi possível enviar o formulário.</p>
                        <p className="mt-1 text-xs leading-relaxed text-red-100/90">
                          {status.message}
                        </p>
                      </div>
                    </div>
                  )}

                  {status.state === "unconfigured" && (
                    <div
                      role="alert"
                      className="border border-[#D9E0E9]/35 bg-[#0A1F44]/90 p-5 text-sm text-[#D9E0E9]"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D9E0E9]" />
                        <div className="space-y-2">
                          <p className="font-semibold text-white">
                            Envio automático ainda não configurado.
                          </p>
                          <p className="text-xs leading-relaxed text-[#D9E0E9]/85">
                            Seus dados foram validados, mas nenhuma mensagem foi enviada porque o
                            serviço de recebimento de formulários (
                            <code className="font-mono text-white">VITE_FORM_ENDPOINT</code>) ainda
                            não está conectado neste ambiente. Utilize uma das opções abaixo para
                            encaminhar sua solicitação:
                          </p>

                          <div className="flex flex-wrap gap-2.5 pt-2">
                            <button
                              type="button"
                              onClick={handleCopySummary}
                              className="inline-flex cursor-pointer items-center gap-2 border border-[#D9E0E9]/35 px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white/10"
                            >
                              {copied ? (
                                <>
                                  <Check className="h-3.5 w-3.5" />
                                  <span>Resumo copiado</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  <span>Copiar solicitação</span>
                                </>
                              )}
                            </button>

                            {proposalWhatsappUrl && (
                              <a
                                href={proposalWhatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-white px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#0A1F44] transition-colors hover:bg-[#F2F4F7]"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                <span>Enviar pelo WhatsApp</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
