<!-- Generated file — do not edit; regenerated with the SDK. -->

# Confirmdestination — operations

Accessor: `client.confirmdestination` · Source: `src/resources/confirmdestination.ts` · 1 operation · Request and error types: namespace `Confirmdestination`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### confirmTopicRuleDestination

- **Signature**: `confirmTopicRuleDestination(request: Confirmdestination.ConfirmTopicRuleDestinationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Confirmdestination.ConfirmTopicRuleDestinationError>`
- **Wire**: `GET /confirmdestination/{confirmationToken+}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Confirmdestination.ConfirmTopicRuleDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Confirmdestination.ConfirmTopicRuleDestinationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `confirmationToken` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictingResourceUpdateException` | `conflictingResourceUpdateExceptionSchema` | `src/models/conflicting-resource-update-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

