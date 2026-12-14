import type { ApiErrorCode } from './api-contract'

const TITLES: Record<ApiErrorCode, string> = {
  VALIDATION_ERROR: 'Запит відхилено',
  CONFLICT: 'Операція неможлива',
  UNPROCESSABLE: 'Неприйнятні дані',
  INTERNAL_ERROR: 'Збій сервера',
  NETWORK_ERROR: "Немає зв'язку з сервером",
  TIMEOUT: 'Сервер не відповів вчасно',
  BAD_RESPONSE: 'Некоректна відповідь сервера',
  UNKNOWN: 'Невідома помилка',
}

export function errorTitle(code: ApiErrorCode): string {
  return TITLES[code]
}
