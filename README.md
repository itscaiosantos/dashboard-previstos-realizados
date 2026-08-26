# Painel Orçamentário 2026 — Previsto × Realizado

Dashboard interativo de controle orçamentário comparando valores **previstos** e **realizados** por categoria de despesa, com projeção de fechamento anual (run-rate).

## Stack

| Camada       | Tecnologia |
|--------------|------------|
| Framework    | React 19 |
| Linguagem    | TypeScript (strict) |
| Build        | Vite 8 (Rolldown) |
| Gráficos     | Recharts 3 |
| Planilhas    | SheetJS (xlsx) — lazy-loaded |
| Testes       | Vitest 4 |

## Começando

```bash
npm install     # instala dependências
npm run dev     # ambiente de desenvolvimento (http://localhost:5173)
npm run build   # build de produção em ./dist
npm run preview # serve o build de produção
npm test        # roda os testes
```

## Como atualizar os dados

Clique em **"Importar planilha"** no topo da página e selecione um arquivo:

### Formato Excel (.xlsx / .xls)
- Usa a aba **"Base dos gráficos"** do arquivo, reconhecendo blocos por categoria:
  - Linha de título `1.NOME DA CATEGORIA` + colunas de JAN a DEZ
  - Linha `PREVISTO` com 12 valores mensais
  - Linha `REALIZADO` com 12 valores mensais

### Formato CSV (; como separador)
Duas variantes aceitas:

1. **Mensal** — `categoria;mes;previsto;realizado`
   ```
   categoria;mes;previsto;realizado
   DESPESAS TRABALHISTAS;Jan;1222500;1330652.85
   DESPESAS TRABALHISTAS;Fev;1225294.36;1234875.43
   ```

2. **Resumo YTD** — `categoria;previstoYTD;realizadoYTD;previstoAnual;runRate;projPct`
   ```
   categoria;previstoYTD;realizadoYTD;previstoAnual;runRate;projPct
   DESPESAS TRABALHISTAS;7348971.8;8658226.83;15642737.96;17316453.66;10.7
   ```

## Estrutura

```
src/
  components/     Componentes React (KPIs, gráficos, tabela, header)
  data/           Dados iniciais (seed) extraídos da planilha
  lib/            Lógica pura (cálculos, formatação, parsing)
  types.ts        Modelo de dados tipado
tests/            Testes de cálculo e parsing
```# dashboard-previstos-realizados
