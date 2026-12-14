import { AppError } from './app-error'

export class ValidationError extends AppError {
  public constructor(message: string) {
    super(400, 'VALIDATION_ERROR', message)
  }
}
