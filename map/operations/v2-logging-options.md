<!-- Generated file — do not edit; regenerated with the SDK. -->

# V2LoggingOptions — operations

Accessor: `client.v2LoggingOptions` · Source: `src/resources/v2-logging-options.ts` · 2 operations · Request and error types: namespace `V2LoggingOptions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV2LoggingOptions2

- **Signature**: `getV2LoggingOptions2(request?: V2LoggingOptions.GetV2LoggingOptions2Request, options?: RequestOptions): ApiPromise<GetV2LoggingOptionsResponse, V2LoggingOptions.GetV2LoggingOptions2Error>`
- **Wire**: `GET /v2LoggingOptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetV2LoggingOptionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `V2LoggingOptions.GetV2LoggingOptions2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"notConfiguredException"` [404] `NotConfiguredException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `V2LoggingOptions.GetV2LoggingOptions2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `verbose` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetV2LoggingOptionsResponse` | `getV2LoggingOptionsResponseSchema` | `src/models/get-v2-logging-options-response.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `NotConfiguredException` | `notConfiguredExceptionSchema` | `src/models/not-configured-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### setV2LoggingOptions2

- **Signature**: `setV2LoggingOptions2(request?: V2LoggingOptions.SetV2LoggingOptions2Request, options?: RequestOptions): ApiPromise<string, V2LoggingOptions.SetV2LoggingOptions2Error>`
- **Wire**: `POST /v2LoggingOptions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `V2LoggingOptions.SetV2LoggingOptions2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `V2LoggingOptions.SetV2LoggingOptions2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V2LoggingOptionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2LoggingOptionsRequest` | `v2LoggingOptionsRequestSchema` | `src/models/v2-logging-options-request.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

