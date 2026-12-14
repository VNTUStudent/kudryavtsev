'use client'

import { Loader2, Wifi } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DIAGNOSTICS_MODES, type DiagnosticsMode } from '@/lib/api/diagnostics-contract'
import { REQUEST_LOG_VISIBLE } from '@/lib/sim/constants'
import type { JournalRecord } from '@/lib/sim/logging/types'
import { useSimStore } from '@/lib/sim/store'

type RequestRecord = Extract<JournalRecord, { kind: 'api-request' }>

const MODE_LABELS: Record<DiagnosticsMode, string> = {
  ok: 'Успіх',
  validation: 'Помилка 400',
  conflict: 'Конфлікт 409',
  crash: 'Збій 500',
  slow: 'Таймаут',
}

function isRequest(record: JournalRecord): record is RequestRecord {
  return record.kind === 'api-request'
}

export function RequestLogPanel() {
  const journal = useSimStore((state) => state.journal)
  const pending = useSimStore((state) => state.pendingRequests)
  const runDiagnostics = useSimStore((state) => state.runDiagnostics)
  const recent = journal.filter(isRequest).slice(-REQUEST_LOG_VISIBLE).reverse()

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Журнал запитів
          {pending > 0 && <Loader2 className="size-3.5 animate-spin" />}
        </CardTitle>
        <CardDescription>Обмін клієнта із сервером: статус, час, код помилки</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <div className="flex flex-wrap gap-1.5">
          {DIAGNOSTICS_MODES.map((mode) => (
            <Button
              key={mode}
              size="xs"
              variant="outline"
              disabled={pending > 0}
              onClick={() => void runDiagnostics(mode)}
            >
              <Wifi data-icon="inline-start" />
              {MODE_LABELS[mode]}
            </Button>
          ))}
        </div>
        {recent.length === 0 && (
          <p className="text-muted-foreground text-xs">Запитів ще не було</p>
        )}
        {recent.map((record, index) => (
          <div
            key={`${record.tick}-${index}`}
            className="text-muted-foreground flex items-center justify-between gap-2 text-xs"
          >
            <span className="truncate">{record.endpoint}</span>
            <span className="flex shrink-0 items-center gap-1.5">
              {record.ms} мс
              <Badge variant={record.ok ? 'secondary' : 'destructive'}>
                {record.ok ? 'OK' : (record.status ?? record.code)}
              </Badge>
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
