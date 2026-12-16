import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Menu,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";
import { MEDIA } from "@/data/agencyData";

const SPECIALTIES = [
  {
    code: "01",
    title: "Reabilitação Oral",
    description:
      "Planejamento integrado para restabelecer função mastigatória, conforto e harmonia estética.",
  },
  {
    code: "02",
    title: "Estética Dental",
    description:
      "Protocolos conservadores focados em naturalidade, proporção facial e acabamento refinado.",
  },
  {
    code: "03",
    title: "Implantodontia",
    description:
      "Soluções planejadas com apoio de imagem digital e acompanhamento criterioso em cada fase.",
  },
  {
    code: "04",
    title: "Ortodontia",
    description:
      "Alinhamento dentário e equilíbrio oclusal com opções discretas e acompanhamento periódico.",
  },
  {
    code: "05",
    title: "Periodontia",
    description:
      "Prevenção, diagnóstico e cuidado contínuo dos tecidos de suporte para saúde bucal duradoura.",
  },
  {
    code: "06",
    title: "Odontologia Preventiva",
    description:
      "Consultas de manutenção, avaliação detalhada e orientação personalizada para cada paciente.",
  },
];

const FICTIONAL_TEAM = [
  {
    name: "Dra. Helena Vasconcelos",
    role: "Reabilitação Oral e Estética",
    note: "Perfil fictício — demonstração",
    image: MEDIA.clinica.doctor1,
  },
  {
    name: "Dr. Rafael Monteiro",
    role: "Implantodontia e Cirurgia",
    note: "Perfil fictício — demonstração",
    image: MEDIA.clinica.doctor2,
  },
  {
    name: "Dra. Camila Nogueira",
    role: "Ortodontia e Prevenção",
    note: "Perfil fictício — demonstração",
    image: MEDIA.clinica.doctor3,
  },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function ClinicaPrimeDemo() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    specialty: "",
    period: "Manhã",
    notes: "",
  });
  const [error, setError] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2 || form.phone.trim().length < 8 || !form.specialty) {
      setError("Preencha nome, telefone/e-mail e selecione uma especialidade para testar a validação.");
      setSubmittedNotice(false);
      return;
    }
    setError("");
    setSubmittedNotice(true);
  };

  const nav = [
    { label: "Início", id: "cp-inicio" },
    { label: "Especialidades", id: "cp-especialidades" },
    { label: "A Clínica", id: "cp-clinica" },
    { label: "Equipe", id: "cp-equipe" },
    { label: "Agendamento", id: "cp-contato" },
  ];

  return (
    <div className="on-light min-h-screen bg-[#F9FBFD] text-[#1D3550]">
      {/* Cabeçalho da demonstração */}
      <header className="sticky top-12 z-40 border-b border-[#E1E9F1] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
          <button
            type="button"
            onClick={() => scrollToId("cp-inicio")}
            className="flex cursor-pointer items-center gap-2.5 text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1E4E79]/25 bg-[#EEF4FA]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1E4E79]" />
            </span>
            <span className="font-[family-name:var(--font-display)] text-base font-bold uppercase tracking-[0.14em] text-[#102A43]">
              Clínica <span className="font-normal text-[#1E4E79]">Prime</span>
            </span>
          </button>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Navegação Clínica Prime">
            {nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToId(item.id)}
                className="cursor-pointer text-sm font-medium text-[#4A6075] transition-colors hover:text-[#102A43]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToId("cp-contato")}
              className="cursor-pointer bg-[#1E4E79] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#163B5C]"
            >
              Agendar consulta
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#D8E2EC] text-[#102A43] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-[#E1E9F1] bg-white px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {nav.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    scrollToId(item.id);
                  }}
                  className="py-1.5 text-left text-sm font-medium text-[#102A43]"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Apresentação principal */}
      <section id="cp-inicio" className="scroll-mt-32 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:px-10 lg:py-24">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[#1E4E79]">
              <span className="h-px w-6 bg-[#1E4E79]" />
              Odontologia Contemporânea
            </span>
            <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#102A43] sm:text-5xl">
              Cuidado clínico, precisão e serenidade em cada detalhe.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#4A6075]">
              Demonstração conceitual de um site para clínica odontológica de alto padrão,
              concebido para transmitir confiança, clareza nas especialidades e facilidade no
              primeiro contato.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => scrollToId("cp-contato")}
                className="inline-flex cursor-pointer items-center gap-2 bg-[#1E4E79] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#163B5C]"
              >
                Solicitar agendamento
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToId("cp-especialidades")}
                className="cursor-pointer border border-[#CBD6E2] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#102A43] transition-colors hover:border-[#1E4E79]"
              >
                Ver especialidades
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-[#E1E9F1] bg-[#EEF4FA]">
              <img
                src={MEDIA.clinica.hero}
                alt="Consultório odontológico moderno e iluminado (imagem ilustrativa)"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Especialidades */}
      <section id="cp-especialidades" className="scroll-mt-32 border-t border-[#E1E9F1] bg-[#F4F7FB] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[#1E4E79]">
              Especialidades
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-[#102A43] sm:text-4xl">
              Áreas de atuação integradas para um cuidado completo.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIALTIES.map((item) => (
              <div
                key={item.code}
                className="border border-[#DCE5EE] bg-white p-8 transition-colors hover:border-[#1E4E79]/45"
              >
                <span className="text-xs font-semibold tabular-nums tracking-[0.2em] text-[#1E4E79]/70">
                  {item.code}
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold text-[#102A43]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A6075]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apresentação da clínica */}
      <section id="cp-clinica" className="scroll-mt-32 bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <img
              src={MEDIA.clinica.interior}
              alt="Ambiente interno da clínica (ilustrativo)"
              className="aspect-[4/5] w-full object-cover border border-[#E1E9F1]"
              loading="lazy"
            />
            <img
              src={MEDIA.clinica.equipment}
              alt="Equipamentos odontológicos modernos (ilustrativo)"
              className="mt-8 aspect-[4/5] w-full object-cover border border-[#E1E9F1]"
              loading="lazy"
            />
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[#1E4E79]">
              A Clínica
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-[#102A43] sm:text-4xl">
              Um espaço planejado para acolher com tranquilidade.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4A6075]">
              Nesta proposta conceitual, a arquitetura do espaço e a linguagem digital caminham
              juntas: tons claros, navegação serena e informações objetivas sobre cada etapa do
              atendimento.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#E1E9F1] pt-8">
              <div className="flex items-start gap-4">
                <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4E79]" strokeWidth={1.6} />
                <div>
                  <h3 className="text-sm font-semibold text-[#102A43]">Avaliação individualizada</h3>
                  <p className="mt-1 text-sm text-[#4A6075]">
                    Escuta atenta e plano de cuidado apresentado com transparência.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4E79]" strokeWidth={1.6} />
                <div>
                  <h3 className="text-sm font-semibold text-[#102A43]">Biossegurança e conforto</h3>
                  <p className="mt-1 text-sm text-[#4A6075]">
                    Ambientes organizados para proporcionar privacidade e bem-estar.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4E79]" strokeWidth={1.6} />
                <div>
                  <h3 className="text-sm font-semibold text-[#102A43]">Abordagem estética natural</h3>
                  <p className="mt-1 text-sm text-[#4A6075]">
                    Equilíbrio entre saúde, função e naturalidade em cada tratamento.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Equipe fictícia */}
      <section id="cp-equipe" className="scroll-mt-32 border-t border-[#E1E9F1] bg-[#F4F7FB] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[#1E4E79]">
                Corpo Clínico (Demonstração)
              </span>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-[#102A43]">
                Equipe ilustrativa
              </h2>
            </div>
            <p className="max-w-md border border-[#CBD6E2] bg-white px-4 py-2.5 text-xs leading-relaxed text-[#4A6075]">
              Aviso: os nomes, cargos e perfis abaixo são inteiramente fictícios, exibidos apenas
              para demonstrar a estrutura visual do projeto conceitual.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {FICTIONAL_TEAM.map((member) => (
              <article key={member.name} className="border border-[#DCE5EE] bg-white">
                <div className="aspect-[4/5] overflow-hidden bg-[#EEF4FA]">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.note}`}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block bg-[#EEF4FA] px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-[#1E4E79]">
                    {member.note}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold text-[#102A43]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#4A6075]">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contato e agendamento */}
      <section id="cp-contato" className="scroll-mt-32 bg-[#102A43] py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[#B8CCE0]">
              Contato e Agendamento
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.02em]">
              Solicite sua avaliação inicial.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#CBD9E6]">
              Fluxo demonstrativo de pré-agendamento. Os dados institucionais abaixo são meramente
              ilustrativos para fins de apresentação visual.
            </p>

            <ul className="mt-8 space-y-4 border-t border-white/15 pt-8 text-sm text-[#CBD9E6]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8CCE0]" />
                <span>Endereço ilustrativo — Bairro Nobre, Cidade / UF</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B8CCE0]" />
                <span>Segunda a sexta, 08h às 19h (horário ilustrativo)</span>
              </li>
              <li className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#B8CCE0]" />
                <span>Atendimento mediante agendamento prévio</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 border border-white/15 bg-white/[0.04] p-7 sm:p-9"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#CBD9E6]">
                    Nome *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Seu nome"
                    className="w-full border border-white/20 bg-[#0C2136] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#CBD9E6]">
                    Telefone ou e-mail *
                  </label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="(00) 00000-0000"
                    className="w-full border border-white/20 bg-[#0C2136] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#CBD9E6]">
                    Especialidade *
                  </label>
                  <select
                    value={form.specialty}
                    onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                    className="w-full border border-white/20 bg-[#0C2136] px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                  >
                    <option value="">Selecione</option>
                    {SPECIALTIES.map((s) => (
                      <option key={s.code} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#CBD9E6]">
                    Preferência de período
                  </label>
                  <select
                    value={form.period}
                    onChange={(e) => setForm({ ...form, period: e.target.value })}
                    className="w-full border border-white/20 bg-[#0C2136] px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                  >
                    <option value="Manhã">Manhã</option>
                    <option value="Tarde">Tarde</option>
                    <option value="Sem preferência">Sem preferência</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#CBD9E6]">
                  Observações
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Informações adicionais (opcional)"
                  className="w-full border border-white/20 bg-[#0C2136] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                />
              </div>

              {error && <p className="text-xs text-red-200">{error}</p>}

              <button
                type="submit"
                className="cursor-pointer bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#102A43] transition-colors hover:bg-[#EEF4FA]"
              >
                Testar solicitação de agendamento
              </button>

              {submittedNotice && (
                <div className="flex items-start gap-3 border border-[#B8CCE0]/40 bg-[#0C2136] p-4 text-xs leading-relaxed text-[#CBD9E6]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B8CCE0]" />
                  <span>
                    Validação concluída. Este é um formulário de demonstração conceitual da{" "}
                    <strong className="text-white">DR. MARKETING</strong> — nenhum agendamento real
                    foi enviado.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0B1E32] py-8 text-center text-xs text-[#9FB4C9]">
        Clínica Prime — Projeto conceitual e ilustrativo desenvolvido por DR. MARKETING.
      </footer>
    </div>
  );
}
