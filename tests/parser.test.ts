import { describe, expect, it } from 'vitest'
import { parseCsvText } from '../src/lib/parser'

describe('parser CSV', () => {
  it('interpreta formato mensal (categoria;mes;previsto;realizado)', () => {
    const csv = `categoria;mes;previsto;realizado
DESPESAS TRABALHISTAS;Jan;1000;1200
DESPESAS TRABALHISTAS;Fev;1000;900
BENEFICIOS;Jan;500;600
BENEFICIOS;Fev;500;400`

    const result = parseCsvText(csv)
    expect(result.categorias.length).toBe(2)
    const trab = result.categorias.find((c) => c.nome === 'DESPESAS TRABALHISTAS')
    expect(trab).toBeDefined()
    expect(trab!.previstoYTD).toBe(2000)
    expect(trab!.realizadoYTD).toBe(2100)
    expect(trab!.varAbs).toBe(100)
  })

  it('rejeita formato desconhecido', () => {
    const csv = `foo;bar
1;2`
    expect(() => parseCsvText(csv)).toThrow()
  })
})