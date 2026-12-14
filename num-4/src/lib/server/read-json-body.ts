import { ValidationError } from '../api/validation-error'

export async function readJsonBody(request: Request): Promise<Record<string, unknown>> {
  let data: unknown
  try {
    data = await request.json()
  } catch {
    throw new ValidationError('Тіло запиту не є валідним JSON')
  }
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    throw new ValidationError("Тіло запиту має бути JSON-об'єктом")
  }
  return data as Record<string, unknown>
}
