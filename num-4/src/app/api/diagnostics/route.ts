import { DiagnosticsService } from '@/lib/server/diagnostics-service'
import { readJsonBody } from '@/lib/server/read-json-body'
import { withErrorHandling } from '@/lib/server/with-error-handling'

const service = new DiagnosticsService()

export const POST = withErrorHandling(async (request) => service.run(await readJsonBody(request)))
