import { buildCategoria, buildDashboard } from './calculations'
import type { DashboardData } from '../types'
import { MESES } from '../types'

const parseNumber = (v: unknown): number => {
  if (typeof v === 'number') return v
  if (typeof v === 'string') {
    const cleaned = v.replace(/[R$\s.]/g, '').replace(',', '.')
    const n = Number(cleaned)
    return Number.isFinite(n) ? n : 0
  }
  return 0
}

function rowGroupsToCategorias(rows: unknown[][]): DashboardData | null {
  const categorias = []
  let i = 0

  while (i < rows.length) {
    const first = rows[i]?.[0]
    if (typeof first === 'string' && first.includes('.')) {
      const nome = first.replace(/^\d+\.\s*/, '').trim()
      const previsto: number[] = []
      const realizado: number[] = []
      let j = i + 1
      while (j < rows.length && rows[j] && rows[j][0] !== undefined && rows[j][0] !== null) {
        const label = String(rows[j][0]).trim()
        if (label === 'PREVISTO') {
          for (let m = 1; m <= 12; m++) previsto[m - 1] = parseNumber(rows[j][m])
        } else if (label === 'REALIZADO') {
          for (let m = 1; m <= 12; m++) realizado[m - 1] = parseNumber(rows[j][m])
        } else {
          break
        }
        j++
      }
      if (nome && previsto.length === 12 && realizado.length === 12) {
        categorias.push(buildCategoria(nome, previsto, realizado))
      }
      i = j
    } else {
      i++
    }
  }

  if (categorias.length === 0) return null
  return buildDashboard(categorias)
}

function parseMonthlyRows(rows: string[][]): DashboardData | null {
  const catMap = new Map<string, { previsto: number[]; realizado: number[] }>()

  for (let i = 1; i < rows.length; i++) {
    const [nome, mes, prev, real] = rows[i].map((c) => c?.trim() ?? '')
    const mi = MESES.indexOf(mes as (typeof MESES)[number])
    if (!nome || mi < 0) continue
    const entry = catMap.get(nome) ?? { previsto: new Array(12).fill(0), realizado: new Array(12).fill(0) }
    entry.previsto[mi] = parseNumber(prev)
    entry.realizado[mi] = parseNumber(real)
    catMap.set(nome, entry)
  }

  if (catMap.size === 0) return null

  const categorias = [...catMap.entries()].map(([nome, e]) =>
    buildCategoria(nome, e.previsto, e.realizado),
  )
  return buildDashboard(categorias)
}

function parseYtdRows(rows: string[][]): DashboardData | null {
  const categorias = []
  for (let i = 1; i < rows.length; i++) {
    const cols = rows[i].map((c) => c?.trim() ?? '')
    if (cols.length < 6) continue
    const [nome, prevYTD, realYTD, prevAnual, runRate, projPct] = cols
    if (!nome) continue
    const cat = buildCategoria(nome, [], [])
    cat.previstoYTD = parseNumber(prevYTD)
    cat.realizadoYTD = parseNumber(realYTD)
    cat.varAbs = cat.realizadoYTD - cat.previstoYTD
    cat.varPct = cat.previstoYTD !== 0 ? (cat.varAbs / cat.previstoYTD) * 100 : 0
    cat.previstoAnual = parseNumber(prevAnual)
    cat.runRate = parseNumber(runRate)
    cat.projPct = parseNumber(projPct)
    categorias.push(cat)
  }
  if (categorias.length === 0) return null
  return buildDashboard(categorias)
}

/** Lógica pura de parsing CSV (testável em Node, sem APIs de browser). */
export function parseCsvText(text: string): DashboardData {
  const lines = text.trim().split(/\r?\n/)
  const rows = lines.map((l) => l.split(';'))
  const header = rows[0]

  const isMonthly =
    header[0]?.toLowerCase().includes('categoria') &&
    header[1]?.toLowerCase().includes('mes')
  const isYtd = header.some(
    (h) => h.toLowerCase().includes('previstoytd') || h.toLowerCase().includes('realizadoytd'),
  )

  if (isMonthly) {
    const parsed = parseMonthlyRows(rows)
    if (parsed) return parsed
  } else if (isYtd) {
    const parsed = parseYtdRows(rows)
    if (parsed) return parsed
  }
  throw new Error('Formato CSV não reconhecido. Use: categoria;mes;previsto;realizado')
}

/** Lógica pura de parsing de matriz vinda de planilha Excel (testável em Node). */
export function parseWorksheetRows(rows: unknown[][]): DashboardData | null {
  return rowGroupsToCategorias(rows)
}

/** Wrapper para File API do browser (FileReader). */
export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result ?? ''))
    reader.onerror = () => reject(new Error('Falha ao ler o arquivo.'))
    reader.readAsText(file)
  })
}

/** Wrapper para File API do browser (ArrayBuffer) + parsing xlsx com lazy-load. */
export async function readXlsxFile(file: File): Promise<DashboardData> {
  const buffer = await new Promise<ArrayBuffer>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as ArrayBuffer)
    reader.onerror = () => reject(new Error('Falha ao ler o arquivo.'))
    reader.readAsArrayBuffer(file)
  })

  const XLSX = await import('xlsx')
  const wb = XLSX.read(buffer, { type: 'array' })
  for (const sheetName of ['Base dos gráficos', wb.SheetNames[0]]) {
    const ws = wb.Sheets[sheetName]
    if (!ws) continue
    const rows = XLSX.utils.sheet_to_json<unknown[]>(ws, { header: 1 })
    const parsed = rowGroupsToCategorias(rows)
    if (parsed) return parsed
  }
  throw new Error('Nenhum bloco de categorias reconhecido na planilha.')
}

export async function parseSpreadsheetFile(file: File): Promise<DashboardData> {
  const ext = file.name.split('.').pop()?.toLowerCase()

  if (ext === 'xlsx' || ext === 'xls') {
    return readXlsxFile(file)
  }
  if (ext === 'csv') {
    const text = await readFileAsText(file)
    return parseCsvText(text)
  }
  throw new Error('Formato não suportado. Use .xlsx, .xls ou .csv')
}