import { useCallback, useState } from 'react'
import type { DashboardData } from './types'
import { emptyDashboard } from './data/seedData'
import { parseSpreadsheetFile } from './lib/parser'
import { accumulatedSeries, periodRange } from './lib/calculations'
import { Header } from './components/Header'
import { KpiRow } from './components/KpiRow'
import { TrendChart } from './components/TrendChart'
import { VarianceChart } from './components/VarianceChart'
import { BarComparison } from './components/BarComparison'
import { Highlights } from './components/Highlights'
import { DetailTable } from './components/DetailTable'

export default function App() {
  const [data, setData] = useState<DashboardData>(emptyDashboard)
  const [importedName, setImportedName] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleImport = useCallback(async (file: File) => {
    setError(null)
    try {
      const parsed = await parseSpreadsheetFile(file)
      setData(parsed)
      setImportedName(file.name)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido ao importar.')
    }
  }, [])

  const series = accumulatedSeries(data.categorias)
  const periodLabel = importedName ? periodRange(data.meses, data.cutoff) : ''

  return (
    <div className="wrap">
      <Header periodLabel={periodLabel} importedName={importedName} onImport={handleImport} />

      {!importedName && (
        <div
          style={{
            background: 'var(--teal-dim)',
            color: 'var(--teal)',
            border: '1px solid var(--teal)',
            borderRadius: 10,
            padding: '12px 16px',
            marginBottom: 20,
            fontFamily: 'var(--mono)',
            fontSize: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v4m0 4h.01" strokeLinecap="round" />
          </svg>
          Nenhuma planilha importada ainda. Clique em <b>Importar planilha</b> para carregar os dados e exibir os resultados.
        </div>
      )}

      {error && (
        <div
          style={{
            background: 'var(--coral-dim)',
            color: 'var(--coral)',
            border: '1px solid var(--coral)',
            borderRadius: 10,
            padding: '12px 16px',
            marginBottom: 20,
            fontFamily: 'var(--mono)',
            fontSize: 12,
          }}
        >
          {error}
        </div>
      )}

      <KpiRow totais={data.totais} periodLabel={periodLabel} />

      <div className="grid-2">
        <div className="panel">
          <div className="panel-head">
            <div className="panel-title">Evolução Acumulada — Previsto x Realizado</div>
            <div className="panel-note">R$ acumulado no ano</div>
          </div>
          <div className="panel-desc">
            Trajetória de gasto acumulado da empresa (todas as categorias somadas) mês a mês,
            comparada ao orçamento acumulado.
          </div>
          <TrendChart series={series} />
        </div>
        <div className="panel">
          <div className="panel-head">
            <div className="panel-title">Variação por Categoria</div>
            <div className="panel-note">% vs. orçado, YTD</div>
          </div>
          <div className="panel-desc">
            Desvio percentual do realizado ({periodLabel}) frente ao previsto no mesmo período, por categoria.
          </div>
          <VarianceChart categorias={data.categorias} />
        </div>
      </div>

      <div className="panel">
        <div className="panel-head">
          <div className="panel-title">Previsto x Realizado por Categoria ({periodLabel})</div>
          <div className="panel-note">R$ acumulado no período</div>
        </div>
        <div className="panel-desc">
          Comparação direta entre o valor orçado e o valor gasto em cada uma das {data.categorias.length} categorias de
          despesa no período fechado.
        </div>
        <BarComparison categorias={data.categorias} />
      </div>

      <div className="panel">
        <div className="panel-head">
          <div className="panel-title">Destaques</div>
          <div className="panel-note">Maiores desvios, {periodLabel}</div>
        </div>
        <Highlights categorias={data.categorias} />
      </div>

      <div className="panel">
        <div className="panel-head">
          <div className="panel-title">Detalhamento por Categoria</div>
          <div className="panel-note">{data.categorias.length} categorias · ordenado por desvio</div>
        </div>
        <div className="panel-desc">
          Previsto e realizado acumulados ({periodLabel}), desvio absoluto e percentual, orçamento anual
          total e projeção de fechamento pelo ritmo atual de gasto (run-rate).
        </div>
        <DetailTable categorias={data.categorias} />
      </div>

      <footer>
        <div className="legend-row" style={{ marginBottom: 10 }}>
          <span>
            <span className="sw" style={{ background: 'var(--teal)' }} />
            Realizado / Abaixo do orçado
          </span>
          <span>
            <span className="sw" style={{ background: 'var(--coral)' }} />
            Previsto / Acima do orçado
          </span>
        </div>
      </footer>
    </div>
  )
}