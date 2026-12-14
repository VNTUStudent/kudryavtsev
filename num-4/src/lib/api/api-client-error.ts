import type { ApiErrorCode } from './api-contract'

export class ApiClientError extends Error {
  public readonly code: ApiErrorCode
  public readonly status: number | null

  public constructor(code: ApiErrorCode, message: string, status: number | null = null) {
    super(message)
    this.name = 'ApiClientError'
    this.code = code
    this.status = status
  }
}
