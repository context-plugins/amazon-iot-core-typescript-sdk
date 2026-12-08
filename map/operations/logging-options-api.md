<!-- Generated file — do not edit; regenerated with the SDK. -->

# LoggingOptionsApi — operations

Accessor: `client.loggingOptionsApi` · Source: `src/resources/logging-options-api.ts` · 2 operations · Request and error types: namespace `LoggingOptionsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLoggingOptions

- **Signature**: `getLoggingOptions(options?: RequestOptions): ApiPromise<GetLoggingOptionsResponse, LoggingOptionsApi.GetLoggingOptionsError>`
- **Wire**: `GET /loggingOptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetLoggingOptionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `LoggingOptionsApi.GetLoggingOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLoggingOptionsResponse` | `getLoggingOptionsResponseSchema` | `src/models/get-logging-options-response.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### setLoggingOptions

- **Signature**: `setLoggingOptions(request?: LoggingOptionsApi.SetLoggingOptionsRequest, options?: RequestOptions): ApiPromise<string, LoggingOptionsApi.SetLoggingOptionsError>`
- **Wire**: `POST /loggingOptions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `LoggingOptionsApi.SetLoggingOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoggingOptionsApi.SetLoggingOptionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `LoggingOptionsPayload` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LoggingOptionsPayload` | `loggingOptionsPayloadSchema` | `src/models/logging-options-payload.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

