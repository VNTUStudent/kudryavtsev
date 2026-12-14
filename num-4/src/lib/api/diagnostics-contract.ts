export const DIAGNOSTICS_MODES = ['ok', 'validation', 'conflict', 'crash', 'slow'] as const

export type DiagnosticsMode = (typeof DIAGNOSTICS_MODES)[number]

export interface DiagnosticsResult {
  mode: DiagnosticsMode
  servedAt: string
}

export interface IDiagnosticsService {
  run(input: unknown): Promise<DiagnosticsResult>
}
