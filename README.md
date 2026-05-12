## Acesse o FinDash Online

<div align="center">

<img src="https://img.shields.io/badge/Status-Online-00CDBD?style=for-the-badge" />
<img src="https://img.shields.io/badge/Deploy-Vercel-black?style=for-the-badge&logo=vercel" />
<img src="https://img.shields.io/badge/Projeto-Responsivo-0EA5E9?style=for-the-badge" />

<br/><br/>

### FinDash Dashboard

Controle financeiro moderno, visual e responsivo.

<br/>

[![Acessar Projeto](https://img.shields.io/badge/ACESSAR%20DASHBOARD-00CDBD?style=for-the-badge&logo=vercel&logoColor=white)](https://findash-dashboard-theta.vercel.app/)

<br/><br/>

**Clique no botão acima para testar o projeto online.**

</div>

# FinDash

FinDash é um dashboard financeiro pessoal moderno para organizar receitas, despesas, economia, cartão de crédito, metas financeiras e movimentações em uma interface clara, responsiva e visualmente profissional.

O projeto foi criado para uso local, sem backend e sem autenticação. Os dados começam zerados e tudo que o usuário cadastrar fica salvo no navegador por meio de `localStorage`.

## Funcionalidades

- Dashboard geral com saldo disponível, entradas, saídas, gastos, cartão e meta principal.
- Saldo inicial configurável para representar o dinheiro disponível no começo do uso.
- Cadastro rápido no Dashboard para receitas, despesas, compras no cartão e economia.
- Abas específicas para receitas, despesas, economia, cartão, metas e movimentações.
- Categorias centralizadas para manter formulários e filtros do Dashboard sempre alinhados.
- Despesas com forma de pagamento: Pix, cartão de débito ou cartão de crédito.
- Configuração de cartão de crédito com limite e dia de vencimento da fatura.
- Registro de pagamento de fatura na aba Despesas.
- Baixa automática do uso do cartão ao pagar a fatura.
- Filtros por busca, data inicial, data final, operação e tipo.
- Filtros próprios por aba, mantendo a navegação mais limpa.
- Paginação automática nas movimentações após 20 itens.
- Gráficos financeiros com base no período filtrado.
- Metas financeiras separadas entre ativas e concluídas.
- Tema dark/light persistido no navegador.
- Layout responsivo com sidebar no desktop e navegação inferior no mobile.
- Footer e página sobre o desenvolvedor.

## Demo do Projeto

Confira a demonstração completa do FinDash no YouTube:

[![Demo do FinDash](https://img.youtube.com/vi/MzB8A8kdh7s/maxresdefault.jpg)](https://www.youtube.com/watch?v=MzB8A8kdh7s)

[![YouTube](https://img.shields.io/badge/YouTube-Ver%20Demo-red?style=for-the-badge&logo=youtube)](https://www.youtube.com/watch?v=MzB8A8kdh7s)

## Como Utilizar

### 1. Abrir o Dashboard

Ao entrar no FinDash, o usuário encontra o resumo financeiro principal. Como o projeto inicia zerado, os cards e gráficos só passam a ter valores depois dos primeiros cadastros.

### 2. Configurar o Saldo Disponível

No Dashboard, use o campo de saldo inicial para informar quanto dinheiro você possui no momento.

Esse valor serve como base para o cálculo do saldo disponível.

### 3. Usar o Cadastro Rápido

Ainda no Dashboard, é possível cadastrar uma movimentação rapidamente:

1. Informe o título.
2. Digite o valor.
3. Escolha a data.
4. Selecione a operação: Receita, Despesa, Cartão ou Economia.
5. Escolha o tipo.
6. Clique em `Adicionar`.

### 4. Cadastrar Receitas

Acesse `Receitas` para registrar entradas de dinheiro.

Tipos disponíveis:

- Trabalho
- Freelance
- Outros

Passo a passo:

1. Informe o nome da receita.
2. Digite o valor.
3. Escolha a data.
4. Selecione o tipo.
5. Clique em `Adicionar receita`.

As receitas aumentam o saldo disponível e alimentam os gráficos de entrada.

### 5. Cadastrar Despesas

Acesse `Despesas` para registrar gastos do dia a dia.

Tipos disponíveis:

- Alimentação
- Moradia
- Casa
- Comunicação
- Saúde
- Transporte
- Educação
- Lazer
- Outros
- Fatura do cartão

Passo a passo:

1. Informe o nome da despesa.
2. Digite o valor.
3. Escolha a data.
4. Selecione o tipo.
5. Escolha a forma de pagamento.
6. Clique em `Adicionar despesa`.

Se a forma escolhida for `Cartão de crédito`, a movimentação entra no relatório do cartão.

### 6. Configurar o Cartão de Crédito

Acesse `Cartão` e use a seção `Configuração do cartão`.

Preencha:

- Limite do cartão.
- Dia de vencimento da fatura.

Depois clique em `Salvar`.

Essa configuração é usada para calcular limite disponível, uso do limite e relatórios do cartão.

### 7. Registrar Compras no Cartão

Você pode registrar compras no cartão de duas formas:

- Pelo cadastro rápido do Dashboard, escolhendo a operação `Cartão`.
- Pela aba `Despesas`, escolhendo a forma de pagamento `Cartão de crédito`.

Essas compras aparecem na aba `Cartão`, nos gráficos e nas movimentações.

### 8. Pagar a Fatura do Cartão

Acesse `Despesas` e selecione o tipo `Fatura do cartão`.

O FinDash calcula a fatura em aberto até a data escolhida e preenche o valor automaticamente. Depois, clique em `Pagar fatura`.

Ao pagar:

- o uso do cartão é abatido;
- o pagamento aparece nas movimentações;
- a aba `Cartão` atualiza os valores.

Se não houver fatura aberta até a data selecionada, o formulário mostra uma mensagem informando isso.

### 9. Criar Metas Financeiras

Acesse `Metas` para cadastrar objetivos financeiros.

Passo a passo:

1. Informe o nome da meta.
2. Defina o valor objetivo.
3. Informe o valor atual.
4. Escolha uma data limite.
5. Selecione a categoria.
6. Clique em adicionar.

As metas são separadas automaticamente entre em andamento e concluídas.

### 10. Registrar Economia

Acesse `Economia` para guardar dinheiro em uma meta ativa.

Passo a passo:

1. Escolha uma meta em andamento.
2. Digite o valor guardado.
3. Escolha a data.
4. Clique em `Adicionar economia`.

Esse valor atualiza o progresso da meta e o gráfico de economia acumulada.

### 11. Usar os Filtros

No Dashboard, o filtro inteligente permite:

- buscar por nome;
- escolher data inicial;
- escolher data final;
- selecionar operação;
- selecionar o tipo referente à operação.

Quando a operação está em `Todas operações`, o filtro de tipo fica oculto para evitar poluição visual.

Nas abas específicas, os filtros são próprios da página:

- Receitas: busca, desde, até e reset.
- Despesas: busca, forma de pagamento, desde, até e reset.
- Economia: busca, desde, até e reset.
- Cartão: busca, desde, até e reset.
- Movimentações: filtros inteligentes.

### 12. Acompanhar Movimentações

A aba `Movimentações` reúne o histórico completo.

Quando uma lista passa de 20 itens, o FinDash cria paginação automática para manter a tela mais leve e organizada.

Também é possível excluir movimentações cadastradas incorretamente.

### 13. Alternar Tema

Use o botão no topo para alternar entre dark e light.

A preferência fica salva no navegador.

## Video no youtube Demo

## Páginas

| Rota | Descrição |
| --- | --- |
| `/` | Dashboard geral, resumo financeiro, cadastro rápido e filtros inteligentes. |
| `/receitas` | Cadastro, filtro, gráfico e listagem de receitas. |
| `/despesas` | Cadastro de despesas, formas de pagamento e pagamento de fatura. |
| `/economia` | Registro de economia vinculada às metas ativas. |
| `/cartao` | Configuração do cartão, limite, uso, gráfico e movimentações do cartão. |
| `/metas` | Cadastro, acompanhamento e remoção de metas financeiras. |
| `/movimentacoes` | Histórico completo com filtros e paginação. |
| `/sobre` | Informações sobre o desenvolvedor. |
| `/configuracoes` | Tema e informações técnicas do projeto. |

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Zustand
- React Router DOM
- Recharts
- Framer Motion
- Lucide React
- ESLint

## Dados e Persistência

O FinDash salva os dados no `localStorage` do navegador.

A store principal fica em:

```txt
src/store/financeStore.ts
```

Ela controla:

- tema;
- filtros;
- saldo inicial;
- transações;
- metas;
- cartão de crédito;
- persistência local.

O projeto não possui banco de dados remoto. Por isso, os dados ficam apenas no dispositivo onde foram cadastrados.

## Estado Inicial

O projeto público inicia zerado:

- saldo inicial: `R$ 0,00`;
- transações: nenhuma;
- metas: nenhuma;
- limite do cartão: `R$ 0,00`;
- vencimento padrão do cartão: dia `10`.

## Estrutura

```txt
src/
  components/
    charts/      Gráficos financeiros
    forms/       Formulários e filtros
    layout/      Sidebar, topbar, footer e navegação mobile
    ui/          Componentes reutilizáveis
  constants/     Categorias compartilhadas entre formulários e filtros
  data/          Dados estáticos do desenvolvedor
  hooks/         Hooks customizados
  pages/         Páginas da aplicação
  store/         Estado global com Zustand
  types/         Tipos TypeScript
  utils/         Cálculos financeiros e formatação
```

## Como Rodar Localmente

Instale as dependências:

```bash
npm install
```

Inicie o servidor:

```bash
npm run dev
```

Acesse:

```txt
http://localhost:5173
```

## Scripts

```bash
npm run dev
```

Inicia o servidor de desenvolvimento.

```bash
npm run build
```

Gera a versão de produção.

```bash
npm run preview
```

Executa uma prévia local do build.

```bash
npm run lint
```

Valida o código com ESLint.

## Build

Para gerar a versão final:

```bash
npm run build
```

Os arquivos finais ficam em:

```txt
dist/
```

## Limitações

- Não possui backend.
- Não possui autenticação.
- Não sincroniza dados entre dispositivos.
- Não consulta banco ou API bancária real.

## Possíveis Melhorias Futuras

- Backend com autenticação.
- Sincronização entre dispositivos.
- Edição de movimentações.
- Exportação em PDF ou CSV.
- Parcelamento de compras.
- Relatórios mensais avançados.
- Testes automatizados.
- Backup e restauração de dados.

## Autor

Projeto criado por **Bruno Lopes**.

- **Portfólio pessoal:** https://ylordakira.github.io/portfolio-site/
- **GitHub:** https://github.com/yLordAkira
- **LinkedIn:** https://www.linkedin.com/in/bruno-lopes-768888339/
