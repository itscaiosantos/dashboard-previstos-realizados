import { useRef } from 'react'

interface HeaderProps {
  periodLabel: string
  importedName: string | null
  onImport: (file: File) => void
}

export function Header({ periodLabel, importedName, onImport }: HeaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <header>
      <div>
        <p className="eyebrow">Financeiro · Controle Orçamentário</p>
        <h1>Previsto × Realizado — Orçamento </h1>
        <p className="subtitle">
          Comparativo entre valores orçados e efetivamente gastos, por categoria de despesa,
          com projeção de fechamento anual baseada no ritmo de gasto observado.
        </p>
      </div>
      <div className="period-chip">
        <span className="dot" />
        Período fechado: {periodLabel ? `${periodLabel}/2026` : '—'}{importedName ? ` · Importado: ${importedName}` : ''}
      </div>
      <div className="import-wrapper">
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          style={{ display: 'none' }}
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) onImport(file)
            e.target.value = ''
          }}
        />
        <button type="button" className="import-btn" onClick={() => inputRef.current?.click()}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 16V4m0 0l-4 4m4-4l4 4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Importar planilha
        </button>
      </div>
    </header>
  )
}