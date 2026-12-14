export type ApiErrorCode =
  | 'VALIDATION_ERROR'
  | 'CONFLICT'
  | 'UNPROCESSABLE'
  | 'INTERNAL_ERROR'
  | 'NETWORK_ERROR'
  | 'TIMEOUT'
  | 'BAD_RESPONSE'
  | 'UNKNOWN'

export interface ApiErrorBody {
  code: ApiErrorCode
  message: string
}

export type ApiEnvelope<T> = { ok: true; data: T } | { ok: false; error: ApiErrorBody }
