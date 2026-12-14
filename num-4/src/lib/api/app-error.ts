import type { ApiErrorCode } from './api-contract'

export class AppError extends Error {
  public readonly status: number
  public readonly code: ApiErrorCode

  public constructor(status: number, code: ApiErrorCode, message: string) {
    super(message)
    this.name = new.target.name
    this.status = status
    this.code = code
  }
}
