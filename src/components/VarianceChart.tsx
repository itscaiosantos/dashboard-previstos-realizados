import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { Categoria } from '../types'
import { fmtPct } from '../lib/format'

interface VarianceChartProps {
  categorias: Categoria[]
}

export function VarianceChart({ categorias }: VarianceChartProps) {
  const data = [...categorias]
    .sort((a, b) => a.varPct - b.varPct)
    .map((c) => ({
      nome: c.nome,
      varPct: c.varPct,
      color: c.varPct >= 0 ? '#e5484d' : '#0e9c88',
    }))

  return (
    <div className="chart-box" style={{ height: 290 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 8, right: 12 }}>
          <CartesianGrid stroke="#e6ebf2" horizontal={false} />
          <XAxis
            type="number"
            tick={{ fontSize: 10.5, fontFamily: "'IBM Plex Mono', monospace" }}
            tickFormatter={(v: number) => `${v}%`}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="nome"
            tick={{ fontSize: 11 }}
            width={220}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(22,32,47,0.04)' }}
            contentStyle={{
              background: '#ffffff',
              border: '1px solid #d8dfe9',
              borderRadius: 8,
              fontSize: 11.5,
              fontFamily: "'IBM Plex Mono', monospace",
            }}
            formatter={(value) => [fmtPct(Number(value)) + ' vs. orçado', 'Desvio']}
          />
          <Bar dataKey="varPct" radius={4} barSize={14} name="Desvio">
            {data.map((d) => (
              <Cell key={d.nome} fill={d.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}