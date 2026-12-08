<!-- Generated file — do not edit; regenerated with the SDK. -->

# Indexing — operations

Accessor: `client.indexing` · Source: `src/resources/indexing.ts` · 2 operations · Request and error types: namespace `Indexing`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getIndexingConfiguration

- **Signature**: `getIndexingConfiguration(options?: RequestOptions): ApiPromise<GetIndexingConfigurationResponse, Indexing.GetIndexingConfigurationError>`
- **Wire**: `GET /indexing/config`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIndexingConfigurationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Indexing.GetIndexingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIndexingConfigurationResponse` | `getIndexingConfigurationResponseSchema` | `src/models/get-indexing-configuration-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateIndexingConfiguration

- **Signature**: `updateIndexingConfiguration(request?: Indexing.UpdateIndexingConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Indexing.UpdateIndexingConfigurationError>`
- **Wire**: `POST /indexing/config`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Indexing.UpdateIndexingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indexing.UpdateIndexingConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetIndexingConfigurationResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIndexingConfigurationResponse` | `getIndexingConfigurationResponseSchema` | `src/models/get-indexing-configuration-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

