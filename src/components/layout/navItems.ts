import {
  ArrowDownCircle,
  ArrowUpCircle,
  CreditCard,
  LayoutDashboard,
  PiggyBank,
  ReceiptText,
  Settings,
  Target,
  UserRound
} from "lucide-react";

export const navItems = [
  { title: "Dashboard", href: "/", icon: LayoutDashboard },
  { title: "Receitas", href: "/receitas", icon: ArrowUpCircle },
  { title: "Despesas", href: "/despesas", icon: ArrowDownCircle },
  { title: "Economia", href: "/economia", icon: PiggyBank },
  { title: "Cartão", href: "/cartao", icon: CreditCard },
  { title: "Metas", href: "/metas", icon: Target },
  { title: "Movimentações", href: "/movimentacoes", icon: ReceiptText },
  { title: "Sobre", href: "/sobre", icon: UserRound },
  { title: "Configurações", href: "/configuracoes", icon: Settings }
];

export const mobileNavItems = navItems;
