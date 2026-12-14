import { AircraftRefuelService } from '@/lib/server/aircraft-refuel-service'
import { readJsonBody } from '@/lib/server/read-json-body'
import { withErrorHandling } from '@/lib/server/with-error-handling'

const service = new AircraftRefuelService()

export const POST = withErrorHandling(async (request) => service.refuel(await readJsonBody(request)))
