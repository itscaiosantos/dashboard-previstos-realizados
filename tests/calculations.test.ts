import { describe, expect, it } from 'vitest'

describe('cálculos', () => {
  it('calcula YTD e totais corretamente', async () => {
    const { buildCategoria, buildDashboard } = await import('../src/lib/calculations')

    const cat = buildCategoria(
      'TESTE',
      [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100],
      [150, 150, 150, 150, 150, 150, 0, 0, 0, 0, 0, 0],
    )

    expect(cat.previstoYTD).toBe(600)
    expect(cat.realizadoYTD).toBe(900)
    expect(cat.varAbs).toBe(300)
    expect(cat.varPct).toBe(50)
    expect(cat.previstoAnual).toBe(1200)
    expect(cat.runRate).toBe(1800)
    expect(cat.projPct).toBe(50)

    const dash = buildDashboard([cat])
    expect(dash.totais.previstoYTD).toBe(600)
    expect(dash.totais.realizadoYTD).toBe(900)
    expect(dash.totais.projPct).toBe(50)
  })

  it('gera série acumulada', async () => {
    const { buildCategoria, accumulatedSeries } = await import('../src/lib/calculations')
    const cat = buildCategoria('T', [100, 100], [50, 50])
    const s = accumulatedSeries([cat])
    expect(s.labels.length).toBe(12)
    expect(s.previsto[1]).toBe(200)
    expect(s.realizado[1]).toBe(100)
  })

  it('detecta o último mês alimentado (cutoff)', async () => {
    const { detectCutoff, buildCategoria } = await import('../src/lib/calculations')
    const cat = buildCategoria('T', [100, 100, 100], [50, 60, 0])
    expect(detectCutoff([cat])).toBe(2)
    const cat3 = buildCategoria('T', [100, 100, 100], [50, 0, 80])
    expect(detectCutoff([cat3])).toBe(3)
  })

  it('formata o período fechado', async () => {
    const { periodRange } = await import('../src/lib/calculations')
    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
    expect(periodRange(meses, 6)).toBe('Jan–Jun')
    expect(periodRange(meses, 1)).toBe('Jan')
    expect(periodRange(meses, 7)).toBe('Jan–Jul')
  })

  it('usa o cutoff detectado ao construir o dashboard', async () => {
    const { buildCategoria, buildDashboard } = await import('../src/lib/calculations')
    const cat = buildCategoria(
      'T',
      [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100],
      [100, 100, 100, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    )
    const dash = buildDashboard([cat])
    expect(dash.cutoff).toBe(3)
    expect(dash.totais.realizadoYTD).toBe(300)
  })
})

describe('formatação', () => {
  it('formata moeda pt-BR', async () => {
    const { fmtCurrency } = await import('../src/lib/format')
    expect(fmtCurrency(1234567.89, 0)).toBe('R$ 1.234.568')
  })

  it('formata porcentagem com sinal', async () => {
    const { fmtPct } = await import('../src/lib/format')
    expect(fmtPct(12.34)).toBe('+12,3%')
    expect(fmtPct(-5)).toBe('-5%')
  })
})