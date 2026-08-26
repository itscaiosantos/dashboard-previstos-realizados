import type { Categoria } from '../types'
import { fmtCurrency, fmtPct } from '../lib/format'

interface HighlightsProps {
  categorias: Categoria[]
}

export function Highlights({ categorias }: HighlightsProps) {
  const over = [...categorias]
    .filter((c) => c.varAbs >= 0)
    .sort((a, b) => b.varAbs - a.varAbs)
    .slice(0, 4)

  const under = [...categorias]
    .filter((c) => c.varAbs < 0)
    .sort((a, b) => a.varAbs - b.varAbs)
    .slice(0, 4)

  const renderItem = (c: Categoria, positive: boolean) => (
    <div className="hl-item" key={c.nome}>
      <div className="name">
        {c.nome}
        <span>{fmtCurrency(c.previstoYTD)} previsto</span>
      </div>
      <div className="val" style={{ color: positive ? 'var(--coral)' : 'var(--teal)' }}>
        {positive ? '+' : ''}{fmtCurrency(c.varAbs)}
        <small>{fmtPct(c.varPct)}</small>
      </div>
    </div>
  )

  return (
    <div className="highlights">
      <div>
        <p className="panel-desc" style={{ marginBottom: 10, color: 'var(--coral)' }}>
          ▲ Acima do orçado
        </p>
        <div className="hl-list">{over.map((c) => renderItem(c, true))}</div>
      </div>
      <div>
        <p className="panel-desc" style={{ marginBottom: 10, color: 'var(--teal)' }}>
          ▼ Abaixo do orçado
        </p>
        <div className="hl-list">{under.map((c) => renderItem(c, false))}</div>
      </div>
    </div>
  )
}