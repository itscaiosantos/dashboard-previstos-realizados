import type { Totais } from '../types'
import { fmtCurrency, fmtPct } from '../lib/format'

interface KpiRowProps {
  totais: Totais
  periodLabel: string
}

interface Kpi {
  label: string
  value: string
  sub: string
  accent: string
}

export function KpiRow({ totais: t, periodLabel }: KpiRowProps) {
  const period = periodLabel ? ` (${periodLabel})` : ''
  const kpis: Kpi[] = [
    {
      label: `Previsto${period}`,
      value: fmtCurrency(t.previstoYTD),
      sub: 'Orçamento acumulado no período fechado',
      accent: 'var(--teal)',
    },
    {
      label: `Realizado${period}`,
      value: fmtCurrency(t.realizadoYTD),
      sub:
        t.varAbs < 0
          ? `<span class="tag pos">${fmtPct(t.varPct)} vs. previsto</span>`
          : `<span class="tag neg">${fmtPct(t.varPct)} vs. previsto</span>`,
      accent: t.varAbs < 0 ? 'var(--teal)' : 'var(--coral)',
    },
    {
      label: 'Desvio Acumulado',
      value: fmtCurrency(Math.abs(t.varAbs)),
      sub: t.varAbs < 0 ? 'Economia frente ao orçado' : 'Estouro frente ao orçado',
      accent: t.varAbs < 0 ? 'var(--teal)' : 'var(--coral)',
    },
    {
      label: 'Projeção de Fechamento',
      value: fmtCurrency(t.runrate),
      sub: `Orçado anual: ${fmtCurrency(t.previstoAnual)} · <span class="tag ${t.projPct < 0 ? 'pos' : 'neg'}">${fmtPct(t.projPct)}</span>`,
      accent: t.projPct < 0 ? 'var(--teal)' : 'var(--coral)',
    },
  ]

  return (
    <div className="kpis">
      {kpis.map((k) => (
        <div key={k.label} className="kpi" style={{ ['--accent' as string]: k.accent }}>
          <div className="kpi-label">{k.label}</div>
          <div className="kpi-value">{k.value}</div>
          <div className="kpi-sub" dangerouslySetInnerHTML={{ __html: k.sub }} />
        </div>
      ))}
    </div>
  )
}