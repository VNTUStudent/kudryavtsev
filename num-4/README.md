# АЗС «Трембіта» v4 — Gas Station Simulator

Browser-based Ukrainian gas station management sim. Lab num-4 builds on num-3 and adds a **client-server layer**: the page sends requests with `fetch` to Next.js Route Handlers, the server processes them with its own logic and returns the result. Error handling (`try` / `catch` / `finally` and `throw`) is implemented and visible on both sides.

New features driven through the API: **aircraft refueling** and **anti-drone air defense (ППО)**.

## Run

```bash
bun install
bun dev
```

Build: `bun run build` · Lint: `bun run lint` · Typecheck: `bunx tsc --noEmit` · Tests: `bun test`

## Request flow

```
panel button -> store action -> callApi() -> ApiClient.post() --fetch--> /api/... route
                                                                          withErrorHandling()
                                                                            readJsonBody + validators
                                                                            service (throws AppError)
panel toast/journal <- callApi finally <- ApiClient (envelope) <---------- JSON {ok, data | error}
```

- **Server** (`src/lib/server/`): `withErrorHandling` wraps every route. `try` runs the handler, `catch` converts any thrown error into the envelope (`AppError` keeps its status, anything else becomes a logged 500), `finally` logs method, path, status and duration. Services are pure classes behind interfaces (`IAircraftRefuelService`, `IAirDefenseService`, `IDiagnosticsService`) and report failures by **throwing** typed errors.
- **Errors** (`src/lib/api/`): `AppError(status, code)` with `ValidationError` (400), `ConflictError` (409), `UnprocessableError` (422). Malformed JSON is a 400, an unexpected exception is a 500, a wrong HTTP method is a 405 from Next.
- **Client** (`src/lib/api/api-client.ts`): `ApiClient.post` uses `fetch` with an `AbortController` timeout (3 s). `try` reads the envelope, `catch` turns network failure, timeout, non-JSON and server errors into one `ApiClientError`, `finally` clears the timer. `callApi` (`src/lib/sim/call-api.ts`) adds a store-level `try/catch/finally`: success applies the result, failure shows a toast, `finally` releases the pending flag and appends an `api-request` record to the journal.
- **Envelope:** `{ "ok": true, "data": ... }` or `{ "ok": false, "error": { "code", "message" } }`.

## Endpoints

| Route | Request | Success | Errors |
|---|---|---|---|
| `POST /api/aircraft/refuel` | `aircraftType`, `fuelType`, `liters`, `reservoirLiters` | price and tariff | 400 bad field, 422 fuel not allowed for the aircraft, 409 not enough fuel in the reservoir |
| `POST /api/air-defense/engage` | `drones`, `ammo`, `seed` | intercepted, leaked, ammo used, strikes, damage fee | 400 bad field, 409 out of ammo |
| `POST /api/diagnostics` | `mode`: `ok`, `validation`, `conflict`, `crash`, `slow` | server time | 400, 409, 500, slow reply (client timeout) |

The server is stateless (Vercel): the client sends the numbers the server needs (reservoir level, ammo) and applies the response to the store. This is a lab-level trade-off: the client is trusted, the server only validates ranges and computes.

## Gameplay additions

- **Aircraft** — three types with a tank size and allowed fuels, sold at a premium tariff. The order drains a reservoir and pays the station.
- **ППО** — a drone wave is resolved on the server with a seeded RNG (same request, same result). Leaked drones destroy fuel in a reservoir and cost a repair fee. Ammo is bought with money.
- **Шахеди та ППО на даху** — after each engagement result the scene plays a one-shot raid driven by the store field `raid` (`src/lib/sim/raid.ts`): Shahed-136 drones fly in from the right, intercepted ones are hit by tracers from the roof turret and burst, leaked ones explode at the pumps (fuel type picks the pump) and burn. Red alert vignette and a result chip accompany it; a radar dish rotates on the shop roof.
- **Журнал запитів** — last requests with status, duration and error code, plus diagnostic buttons that trigger every error class on demand. Requests, refuelings, waves and ammo purchases also land in the NDJSON journal.

The tick engine from num-3 is untouched (`bun test`: 26 tests, regression baseline unchanged).

## Demonstrating errors

Enter 5 liters or 99999 liters (400), a light aircraft with diesel (422), an order larger than the reservoir allows (409), 0 or 99 drones (400), attack with empty ammo (409), the «Збій 500» and «Таймаут» diagnostic buttons, or switch the browser to offline (network error).

## Differences from num-3

num-3 stays frozen. num-4 adds `ammo` to the state, the API layer, routes, three panels and new journal record kinds; the tick pipeline and its golden baseline are identical.
