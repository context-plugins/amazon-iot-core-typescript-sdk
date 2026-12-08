<!-- Generated file — do not edit; regenerated with the SDK. -->

# V2LoggingLevel — operations

Accessor: `client.v2LoggingLevel` · Source: `src/resources/v2-logging-level.ts` · 3 operations · Request and error types: namespace `V2LoggingLevel`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteV2LoggingLevel2

- **Signature**: `deleteV2LoggingLevel2(request: V2LoggingLevel.DeleteV2LoggingLevel2Request, options?: RequestOptions): ApiPromise<string, V2LoggingLevel.DeleteV2LoggingLevel2Error>`
- **Wire**: `DELETE /v2LoggingLevel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `V2LoggingLevel.DeleteV2LoggingLevel2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `V2LoggingLevel.DeleteV2LoggingLevel2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `targetType` | `query` | `TargetTypeVariantQipmwb` | yes |
| `targetName` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TargetTypeVariantQipmwb` | `targetTypeVariantQipmwbSchema` | `src/models/target-type-variant-qipmwb.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### listV2LoggingLevels2

- **Signature**: `listV2LoggingLevels2(request?: V2LoggingLevel.ListV2LoggingLevels2Request, options?: RequestOptions): ApiPromise<ListV2LoggingLevelsResponse, V2LoggingLevel.ListV2LoggingLevels2Error>`
- **Wire**: `GET /v2LoggingLevel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListV2LoggingLevelsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `V2LoggingLevel.ListV2LoggingLevels2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"notConfiguredException"` [404] `NotConfiguredException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `V2LoggingLevel.ListV2LoggingLevels2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `targetType` | `query` | `TargetTypeVariantQipmwb` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TargetTypeVariantQipmwb` | `targetTypeVariantQipmwbSchema` | `src/models/target-type-variant-qipmwb.ts` |
| `ListV2LoggingLevelsResponse` | `listV2LoggingLevelsResponseSchema` | `src/models/list-v2-logging-levels-response.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `NotConfiguredException` | `notConfiguredExceptionSchema` | `src/models/not-configured-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### setV2LoggingLevel2

- **Signature**: `setV2LoggingLevel2(request?: V2LoggingLevel.SetV2LoggingLevel2Request, options?: RequestOptions): ApiPromise<string, V2LoggingLevel.SetV2LoggingLevel2Error>`
- **Wire**: `POST /v2LoggingLevel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `V2LoggingLevel.SetV2LoggingLevel2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"notConfiguredException"` [404] `NotConfiguredException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `V2LoggingLevel.SetV2LoggingLevel2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V2LoggingLevelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2LoggingLevelRequest` | `v2LoggingLevelRequestSchema` | `src/models/v2-logging-level-request.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotConfiguredException` | `notConfiguredExceptionSchema` | `src/models/not-configured-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

