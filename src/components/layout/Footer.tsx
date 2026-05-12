import { ExternalLink, Github, Linkedin, Sparkles } from "lucide-react";
import { developer } from "../../data/developer";

const links = [
  { label: "Portfólio", href: developer.portfolioUrl, icon: ExternalLink },
  { label: "GitHub", href: developer.githubUrl, icon: Github },
  { label: "LinkedIn", href: developer.linkedinUrl, icon: Linkedin }
];

export function Footer() {
  return (
    <footer className="glass-card premium-border overflow-hidden rounded-3xl p-5">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400 text-slate-950 shadow-lg shadow-emerald-500/20">
            <Sparkles size={22} />
          </div>
          <div>
            <p className="text-sm font-black sm:text-base">Criado por Bruno Lopes</p>
            <p className="mt-1 text-xs leading-5 text-[var(--muted)] sm:text-sm">
              FinDash nasceu como um painel financeiro moderno, com dados claros, visual premium e navegação fluida.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 text-xs font-black text-[var(--text)] transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-white/[0.12]"
            >
              <link.icon size={16} />
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
