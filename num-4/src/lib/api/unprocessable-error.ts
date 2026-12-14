import { AppError } from './app-error'

export class UnprocessableError extends AppError {
  public constructor(message: string) {
    super(422, 'UNPROCESSABLE', message)
  }
}
