import type { Categoria, DashboardData, Totais } from '../types'
import { CUTOFF, MESES } from '../types'

export function buildCategoria(
  nome: string,
  previsto: number[],
  realizado: number[],
  cutoff: number = CUTOFF,
): Categoria {
  const previstoYTD = previsto.slice(0, cutoff).reduce((a, b) => a + b, 0)
  const realizadoYTD = realizado.slice(0, cutoff).reduce((a, b) => a + b, 0)
  const varAbs = realizadoYTD - previstoYTD
  const varPct = previstoYTD !== 0 ? (varAbs / previstoYTD) * 100 : 0
  const previstoAnual = previsto.reduce((a, b) => a + b, 0)

  const hasRealizado = realizado.slice(0, cutoff).some((v) => v !== 0)
  const runRate = hasRealizado
    ? (realizadoYTD / cutoff) * 12
    : previstoAnual
  const projPct = previstoAnual !== 0 ? ((runRate - previstoAnual) / previstoAnual) * 100 : 0

  return {
    nome,
    previsto,
    realizado,
    previstoYTD,
    realizadoYTD,
    varAbs,
    varPct,
    previstoAnual,
    runRate,
    projPct,
  }
}

/** Detecta o último mês com qualquer valor realizado na planilha (1-based). */
export function detectCutoff(categorias: Pick<Categoria, 'realizado'>[]): number {
  let last = 1
  for (const c of categorias) {
    for (let m = 0; m < c.realizado.length; m++) {
      if (c.realizado[m] !== 0) last = Math.max(last, m + 1)
    }
  }
  return Math.max(1, Math.min(last, MESES.length))
}

export function buildTotais(categorias: Categoria[]): Totais {
  const previstoYTD = categorias.reduce((s, c) => s + c.previstoYTD, 0)
  const realizadoYTD = categorias.reduce((s, c) => s + c.realizadoYTD, 0)
  const varAbs = realizadoYTD - previstoYTD
  const varPct = previstoYTD !== 0 ? (varAbs / previstoYTD) * 100 : 0
  const previstoAnual = categorias.reduce((s, c) => s + c.previstoAnual, 0)
  const runrate = categorias.reduce((s, c) => s + c.runRate, 0)
  const projPct = previstoAnual !== 0 ? ((runrate - previstoAnual) / previstoAnual) * 100 : 0

  return { previstoYTD, realizadoYTD, varAbs, varPct, previstoAnual, runrate, projPct }
}

export function buildDashboard(categorias: Categoria[], explicitCutoff?: number): DashboardData {
  const cutoff = explicitCutoff ?? detectCutoff(categorias)
  const rebuilt = categorias.map((c) =>
    buildCategoria(c.nome, c.previsto, c.realizado, cutoff),
  )
  return {
    meses: [...MESES],
    cutoff,
    categorias: rebuilt,
    totais: buildTotais(rebuilt),
  }
}

export interface AccumulatedSeries {
  labels: string[]
  previsto: number[]
  realizado: number[]
}

/** Formata o intervalo fechado, ex.: "Jan–Jun" ou "Jan" quando só há um mês. */
export function periodRange(meses: string[], cutoff: number): string {
  if (cutoff <= 1) return meses[0] ?? ''
  return `${meses[0]}–${meses[cutoff - 1]}`
}

export function accumulatedSeries(categorias: Categoria[]): AccumulatedSeries {
  const labels: string[] = []
  const previsto: number[] = []
  const realizado: number[] = []
  let accP = 0
  let accR = 0

  MESES.forEach((mes: string, m: number) => {
    accP += categorias.reduce((s, c) => s + (c.previsto[m] ?? 0), 0)
    accR += categorias.reduce((s, c) => s + (c.realizado[m] ?? 0), 0)
    labels.push(mes)
    previsto.push(accP)
    realizado.push(accR)
  })

  return { labels, previsto, realizado }
}