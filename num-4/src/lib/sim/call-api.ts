import { toast } from 'sonner'
import { ApiClientError } from '../api/api-client-error'
import { errorTitle } from '../api/error-messages'
import { appendJournal } from './logging/journal'
import type { SetState, SimStore } from './store-types'

function asClientError(error: unknown): ApiClientError {
  if (error instanceof ApiClientError) return error
  return new ApiClientError('UNKNOWN', error instanceof Error ? error.message : 'Невідома помилка')
}

export async function callApi<TResult>(
  set: SetState,
  endpoint: string,
  send: () => Promise<TResult>,
  apply: (state: SimStore, result: TResult) => void
): Promise<TResult | null> {
  const startedAt = performance.now()
  let failure: ApiClientError | null = null
  set((state) => {
    state.pendingRequests += 1
  })
  try {
    const result = await send()
    set((state) => apply(state, result))
    return result
  } catch (error) {
    failure = asClientError(error)
    toast.error(errorTitle(failure.code), { description: failure.message })
    return null
  } finally {
    const ms = Math.round(performance.now() - startedAt)
    set((state) => {
      state.pendingRequests -= 1
      state.journal = appendJournal(state.journal, {
        kind: 'api-request',
        tick: state.tick,
        endpoint,
        ok: failure === null,
        status: failure?.status ?? null,
        code: failure?.code ?? null,
        ms,
      })
    })
  }
}
