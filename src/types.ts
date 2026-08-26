export interface Categoria {
  nome: string
  previsto: number[]
  realizado: number[]
  previstoYTD: number
  realizadoYTD: number
  varAbs: number
  varPct: number
  previstoAnual: number
  runRate: number
  projPct: number
}

export interface Totais {
  previstoYTD: number
  realizadoYTD: number
  varAbs: number
  varPct: number
  previstoAnual: number
  runrate: number
  projPct: number
}

export interface DashboardData {
  meses: string[]
  cutoff: number
  categorias: Categoria[]
  totais: Totais
}

export const MESES = [
  'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
  'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez',
] as const

export const CUTOFF = 6