import type { Categoria } from '../types'
import { fmtCurrency, fmtPct } from '../lib/format'

interface DetailTableProps {
  categorias: Categoria[]
}

export function DetailTable({ categorias }: DetailTableProps) {
  const sorted = [...categorias].sort((a, b) => b.varAbs - a.varAbs)
  const maxAbs = Math.max(...categorias.map((c) => Math.abs(c.varPct)))

  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Categoria</th>
            <th>Previsto YTD</th>
            <th>Realizado YTD</th>
            <th>Desvio</th>
            <th>Desvio %</th>
            <th>Orçado Anual</th>
            <th>Projeção Anual</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((c) => {
            const isOver = c.varAbs >= 0
            const barW = Math.min(100, (Math.abs(c.varPct) / maxAbs) * 100)
            return (
              <tr key={c.nome}>
                <td>
                  <span
                    className="status-dot"
                    style={{ background: isOver ? '#e5484d' : '#0e9c88' }}
                  />
                  {c.nome}
                </td>
                <td>{fmtCurrency(c.previstoYTD)}</td>
                <td>{fmtCurrency(c.realizadoYTD)}</td>
                <td className={isOver ? 'num-pos' : 'num-neg'}>
                  {isOver ? '+' : ''}{fmtCurrency(c.varAbs)}
                </td>
                <td>
                  <div className="bar-cell">
                    <span className={isOver ? 'num-pos' : 'num-neg'}>{fmtPct(c.varPct)}</span>
                    <div className="mini-bar">
                      <i
                        style={{
                          width: `${barW}%`,
                          background: isOver ? '#e5484d' : '#0e9c88',
                          marginLeft: isOver ? '0' : 'auto',
                        }}
                      />
                    </div>
                  </div>
                </td>
                <td>{fmtCurrency(c.previstoAnual)}</td>
                <td className={c.projPct >= 0 ? 'num-pos' : 'num-neg'}>
                  {fmtCurrency(c.runRate)}{' '}
                  <span style={{ color: 'var(--ink-faint)' }}>({fmtPct(c.projPct)})</span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}