import { ValidationError } from '../api/validation-error'

export function asRecord(input: unknown): Record<string, unknown> {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    throw new ValidationError("Очікується JSON-об'єкт")
  }
  return input as Record<string, unknown>
}

export function readInteger(
  source: Record<string, unknown>,
  key: string,
  min: number,
  max: number
): number {
  const value = source[key]
  if (typeof value !== 'number' || !Number.isInteger(value)) {
    throw new ValidationError(`Поле «${key}» має бути цілим числом`)
  }
  if (value < min || value > max) {
    throw new ValidationError(`Поле «${key}» має бути в межах ${min}..${max}`)
  }
  return value
}

export function readChoice<T extends string>(
  source: Record<string, unknown>,
  key: string,
  choices: readonly T[]
): T {
  const value = source[key]
  const match = choices.find((choice) => choice === value)
  if (match === undefined) {
    throw new ValidationError(`Поле «${key}» має бути одним із: ${choices.join(', ')}`)
  }
  return match
}
