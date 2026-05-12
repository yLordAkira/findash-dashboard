import { motion } from "framer-motion";
import { Database, MoonStar, Palette, ShieldCheck } from "lucide-react";
import { Page } from "../components/ui/Page";
import { ThemeToggle } from "../components/ui/ThemeToggle";

const settings = [
  {
    icon: MoonStar,
    title: "Tema dark/light",
    description: "Alternância persistida no localStorage para manter a preferência do usuário."
  },
  {
    icon: Database,
    title: "Pronto para backend",
    description: "Dados mockados centralizados e store separada para integração futura com API."
  },
  {
    icon: ShieldCheck,
    title: "Acessibilidade básica",
    description: "Botões com aria-label, contraste ajustado e foco visível."
  },
  {
    icon: Palette,
    title: "Design system",
    description: "Variáveis CSS, componentes reutilizáveis e padrão visual consistente."
  }
];

export function SettingsPage() {
  return (
    <Page title="Configurações" description="Ajustes da experiência, tema e preparação técnica para futuras evoluções.">
      <div className="glass-card flex items-center justify-between rounded-3xl p-5">
        <div>
          <h3 className="font-black">Aparência</h3>
          <p className="mt-1 text-sm text-[var(--muted)]">Alterne entre modo escuro e claro.</p>
        </div>
        <ThemeToggle />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {settings.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className="glass-card rounded-3xl p-5"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.08] text-cyan-300">
              <item.icon />
            </div>
            <h3 className="mt-5 font-black">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </Page>
  );
}
