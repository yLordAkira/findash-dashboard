import { motion } from "framer-motion";
import { Code2, ExternalLink, Github, Linkedin, Palette, Rocket, ShieldCheck } from "lucide-react";
import { Page } from "../components/ui/Page";
import { developer } from "../data/developer";

const profileLinks = [
  {
    label: "Portfólio pessoal",
    href: developer.portfolioUrl,
    icon: ExternalLink,
    description: "Projetos, experiências e trabalhos reunidos em um só lugar."
  },
  {
    label: "GitHub",
    href: developer.githubUrl,
    icon: Github,
    description: "Código, estudos, projetos pessoais e evolução técnica."
  },
  {
    label: "LinkedIn",
    href: developer.linkedinUrl,
    icon: Linkedin,
    description: "Perfil profissional, conexões e trajetória."
  }
];

const highlights = [
  {
    icon: Code2,
    title: "Código limpo",
    description: "Componentes organizados, tipagem forte e estrutura preparada para evoluir."
  },
  {
    icon: Palette,
    title: "Interface marcante",
    description: "Visual moderno, tema dark/light e detalhes pensados para uma experiência mais agradável."
  },
  {
    icon: ShieldCheck,
    title: "Base confiável",
    description: "Projeto validado com lint, build e uma arquitetura simples de manter."
  }
];

export function DeveloperPage() {
  return (
    <Page
      title="Sobre o desenvolvedor"
      description="Conheça quem criou o FinDash e acompanhe outros projetos, códigos e contatos profissionais."
    >
      <section className="glass-card premium-border overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr] xl:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs font-black text-emerald-300">
              <Rocket size={15} />
              Criador do FinDash
            </div>
            <h3 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">{developer.name}</h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
              {developer.tagline} Este dashboard foi construído para unir controle financeiro, design sofisticado e uma base técnica pronta para crescer.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {profileLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-3 text-sm font-black text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:-translate-y-1"
                >
                  <link.icon size={17} />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5">
            <img
              src="/findash-logo.png"
              alt="Logo FinDash"
              className="h-40 w-full rounded-2xl bg-slate-950/30 object-contain p-3 shadow-2xl shadow-cyan-500/10 sm:h-48 sm:p-4"
            />
            <div className="mt-5 grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                <p className="text-xs font-bold uppercase text-[var(--muted)]">Projeto</p>
                <p className="mt-1 font-black">FinDash</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                <p className="text-xs font-bold uppercase text-[var(--muted)]">Autor</p>
                <p className="mt-1 font-black">{developer.name}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                <p className="text-xs font-bold uppercase text-[var(--muted)]">Stack</p>
                <p className="mt-1 font-black">React + TypeScript</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-3">
        {highlights.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className="glass-card rounded-3xl p-5"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-400/12 text-cyan-300">
              <item.icon size={21} />
            </div>
            <h3 className="mt-5 font-black">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.description}</p>
          </motion.article>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {profileLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="glass-card group rounded-3xl p-5 transition hover:-translate-y-1 hover:border-cyan-400/40"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/[0.08] text-emerald-300">
                <link.icon size={20} />
              </div>
              <ExternalLink className="text-[var(--muted)] transition group-hover:text-cyan-300" size={18} />
            </div>
            <h3 className="mt-5 font-black">{link.label}</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{link.description}</p>
          </a>
        ))}
      </div>
    </Page>
  );
}
