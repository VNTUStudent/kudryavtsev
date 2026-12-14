import { AppError } from '../api/app-error'
import type { ApiEnvelope } from '../api/api-contract'

type Handler = (request: Request) => Promise<unknown>

function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error
  console.error('[api] unexpected failure', error)
  return new AppError(500, 'INTERNAL_ERROR', 'Внутрішня помилка сервера')
}

function respond(envelope: ApiEnvelope<unknown>, status: number): Response {
  return Response.json(envelope, { status })
}

export function withErrorHandling(handler: Handler): (request: Request) => Promise<Response> {
  return async (request) => {
    const startedAt = performance.now()
    const requestId = crypto.randomUUID().slice(0, 8)
    let status = 200
    try {
      const data = await handler(request)
      return respond({ ok: true, data }, status)
    } catch (error) {
      const appError = toAppError(error)
      status = appError.status
      return respond({ ok: false, error: { code: appError.code, message: appError.message } }, status)
    } finally {
      const elapsed = Math.round(performance.now() - startedAt)
      console.info(`[api] ${requestId} ${request.method} ${new URL(request.url).pathname} ${status} ${elapsed}ms`)
    }
  }
}
