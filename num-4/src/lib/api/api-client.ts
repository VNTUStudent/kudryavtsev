import { API_TIMEOUT_MS } from '../sim/constants'
import { ApiClientError } from './api-client-error'
import type { ApiEnvelope } from './api-contract'

function toClientError(error: unknown): ApiClientError {
  if (error instanceof ApiClientError) return error
  if (error instanceof DOMException && error.name === 'AbortError') {
    return new ApiClientError('TIMEOUT', 'Сервер не відповів за відведений час')
  }
  if (error instanceof TypeError) {
    return new ApiClientError('NETWORK_ERROR', "Не вдалося з'єднатися з сервером")
  }
  const message = error instanceof Error ? error.message : 'Невідома помилка'
  return new ApiClientError('UNKNOWN', message)
}

async function readEnvelope<T>(response: Response): Promise<ApiEnvelope<T>> {
  try {
    return (await response.json()) as ApiEnvelope<T>
  } catch {
    throw new ApiClientError(
      'BAD_RESPONSE',
      `Сервер повернув не JSON (HTTP ${response.status})`,
      response.status
    )
  }
}

export class ApiClient {
  private readonly _timeoutMs: number

  public constructor(timeoutMs: number = API_TIMEOUT_MS) {
    this._timeoutMs = timeoutMs
  }

  public async post<TRequest, TResult>(path: string, body: TRequest): Promise<TResult> {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), this._timeoutMs)
    try {
      const response = await fetch(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      })
      const envelope = await readEnvelope<TResult>(response)
      if (!envelope.ok) {
        throw new ApiClientError(envelope.error.code, envelope.error.message, response.status)
      }
      return envelope.data
    } catch (error) {
      throw toClientError(error)
    } finally {
      clearTimeout(timer)
    }
  }
}

export const apiClient = new ApiClient()
