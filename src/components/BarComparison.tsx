import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { Categoria } from '../types'
import { fmtCurrency, fmtShortCurrency } from '../lib/format'

interface BarComparisonProps {
  categorias: Categoria[]
}

export function BarComparison({ categorias }: BarComparisonProps) {
  const data = [...categorias]
    .sort((a, b) => b.previstoYTD - a.previstoYTD)
    .map((c) => ({
      nome: c.nome,
      previsto: c.previstoYTD,
      realizado: c.realizadoYTD,
    }))

  return (
    <div className="chart-box" style={{ height: 320 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 8 }}>
          <CartesianGrid stroke="#e6ebf2" vertical={false} />
          <XAxis
            dataKey="nome"
            tick={{ fontSize: 10.5 }}
            interval={0}
            angle={-25}
            textAnchor="end"
            height={130}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10.5, fontFamily: "'IBM Plex Mono', monospace" }}
            tickFormatter={fmtShortCurrency}
            axisLine={false}
            tickLine={false}
            width={50}
          />
          <Tooltip
            contentStyle={{
              background: '#ffffff',
              border: '1px solid #d8dfe9',
              borderRadius: 8,
              fontSize: 11.5,
              fontFamily: "'IBM Plex Mono', monospace",
            }}
            formatter={(value, name) => [fmtCurrency(Number(value)), String(name)]}
          />
          <Legend
            verticalAlign="top"
            align="right"
            iconType="circle"
            wrapperStyle={{ fontSize: 11.5, paddingBottom: 12 }}
          />
          <Bar dataKey="previsto" name="Previsto" fill="rgba(229,72,77,0.8)" radius={3} barSize={14} />
          <Bar dataKey="realizado" name="Realizado" fill="#0e9c88" radius={3} barSize={14} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}