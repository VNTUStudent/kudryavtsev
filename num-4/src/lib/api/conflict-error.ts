import { AppError } from './app-error'

export class ConflictError extends AppError {
  public constructor(message: string) {
    super(409, 'CONFLICT', message)
  }
}
