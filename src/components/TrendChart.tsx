import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { AccumulatedSeries } from '../lib/calculations'
import { fmtCurrency, fmtShortCurrency } from '../lib/format'

interface TrendChartProps {
  series: AccumulatedSeries
}

export function TrendChart({ series }: TrendChartProps) {
  const data = series.labels.map((label, i) => ({
    label,
    previsto: series.previsto[i],
    realizado: series.realizado[i],
  }))

  return (
    <div className="chart-box" style={{ height: 230 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid stroke="#e6ebf2" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10.5, fontFamily: "'IBM Plex Mono', monospace" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={fmtShortCurrency}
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
            formatter={(value) => [fmtCurrency(Number(value)), String(name)]}
          />
          <Legend
            verticalAlign="top"
            align="right"
            iconType="circle"
            wrapperStyle={{ fontSize: 11.5, paddingBottom: 12 }}
          />
          <Area
            type="monotone"
            dataKey="previsto"
            name="Previsto acumulado"
            stroke="#e5484d"
            strokeWidth={2}
            strokeDasharray="5 3"
            fill="rgba(229,72,77,0.08)"
            dot={false}
            activeDot={false}
          />
          <Area
            type="monotone"
            dataKey="realizado"
            name="Realizado acumulado"
            stroke="#0e9c88"
            strokeWidth={2.5}
            fill="rgba(14,156,136,0.14)"
            dot={{ r: 2, fill: '#0e9c88' }}
            activeDot={{ r: 4 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}