import { buildCategoria, buildDashboard } from '../lib/calculations'
import type { DashboardData } from '../types'

const CATEGORIA_NAMES = [
  'DESPESAS ADMINISTRATIVAS',
  'DESPESAS FINANCEIRAS',
  'DESPESAS TRABALHISTAS',
  'ENCARGOS SOCIAIS',
  'BENEFÍCIOS',
  'ALUGUÉIS',
  'SERVIÇOS DE TERCEIROS',
  'IMPOSTOS',
  'DESPESAS COM FROTAS',
  'INVESTIMENTO',
  'PROM, SAÚDE E SEG DO COLABORADOR',
  'DESPESAS EXECUÇÃO DOS SERVIÇOS',
]

const ZEROS = new Array(12).fill(0) as number[]

/** Dashboard inicial vazio (valores zerados), aguardando importação de planilha. */
export const emptyDashboard: DashboardData = buildDashboard(
  CATEGORIA_NAMES.map((nome) => buildCategoria(nome, [...ZEROS], [...ZEROS])),
)