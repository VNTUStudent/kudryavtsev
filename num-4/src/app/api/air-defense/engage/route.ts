import { AirDefenseService } from '@/lib/server/air-defense-service'
import { readJsonBody } from '@/lib/server/read-json-body'
import { withErrorHandling } from '@/lib/server/with-error-handling'

const service = new AirDefenseService()

export const POST = withErrorHandling(async (request) => service.engage(await readJsonBody(request)))
