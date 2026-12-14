import { ConflictError } from '../api/conflict-error'
import { ValidationError } from '../api/validation-error'
import { DIAGNOSTICS_MODES, type DiagnosticsResult, type IDiagnosticsService } from '../api/diagnostics-contract'
import { DIAGNOSTICS_SLOW_MS } from '../sim/constants'
import { asRecord, readChoice } from './field-readers'

export class DiagnosticsService implements IDiagnosticsService {
  public async run(input: unknown): Promise<DiagnosticsResult> {
    const mode = readChoice(asRecord(input), 'mode', DIAGNOSTICS_MODES)
    if (mode === 'validation') throw new ValidationError('Навмисно некоректний запит для перевірки')
    if (mode === 'conflict') throw new ConflictError('Навмисний конфлікт стану для перевірки')
    if (mode === 'crash') throw new Error('Навмисний збій сервера для перевірки')
    if (mode === 'slow') await new Promise((resolve) => setTimeout(resolve, DIAGNOSTICS_SLOW_MS))
    return { mode, servedAt: new Date().toISOString() }
  }
}
