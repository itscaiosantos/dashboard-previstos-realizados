export const fmtCurrency = (v: number, dec = 0): string =>
  'R$ ' + Number(v).toLocaleString('pt-BR', {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  })

export const fmtShortCurrency = (v: number): string => {
  const abs = Math.abs(v)
  if (abs >= 1_000_000)
    return (v / 1_000_000).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + 'M'
  if (abs >= 1_000)
    return (v / 1_000).toLocaleString('pt-BR', { maximumFractionDigits: 0 }) + 'k'
  return v.toLocaleString('pt-BR')
}

export const fmtPct = (v: number): string =>
  (v > 0 ? '+' : '') + v.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%'

export const fmtNumber = (v: number, dec = 0): string =>
  Number(v).toLocaleString('pt-BR', {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  })