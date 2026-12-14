import { toast } from 'sonner'
import { apiClient } from '../api/api-client'
import type { DiagnosticsMode, DiagnosticsResult } from '../api/diagnostics-contract'
import { callApi } from './call-api'
import type { SetState } from './store-types'

export function createDiagnosticsActions(set: SetState) {
  return {
    runDiagnostics: async (mode: DiagnosticsMode): Promise<void> => {
      const result = await callApi<DiagnosticsResult>(
        set,
        '/api/diagnostics',
        () => apiClient.post('/api/diagnostics', { mode }),
        () => {}
      )
      if (result !== null) toast.success('Сервер відповів', { description: `Режим: ${result.mode}` })
    },
  }
}
