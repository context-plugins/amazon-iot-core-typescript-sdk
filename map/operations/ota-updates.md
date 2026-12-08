<!-- Generated file — do not edit; regenerated with the SDK. -->

# OtaUpdates — operations

Accessor: `client.otaUpdates` · Source: `src/resources/ota-updates.ts` · 4 operations · Request and error types: namespace `OtaUpdates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createOtaUpdate

- **Signature**: `createOtaUpdate(request: OtaUpdates.CreateOtaUpdateRequest, options?: RequestOptions): ApiPromise<CreateOtaUpdateResponse, OtaUpdates.CreateOtaUpdateError>`
- **Wire**: `POST /otaUpdates/{otaUpdateId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateOtaUpdateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `OtaUpdates.CreateOtaUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OtaUpdates.CreateOtaUpdateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `otaUpdateId` | `path` | `string` | yes |
| `body` | `body` | `OtaUpdatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OtaUpdatesRequest` | `otaUpdatesRequestSchema` | `src/models/ota-updates-request.ts` |
| `CreateOtaUpdateResponse` | `createOtaUpdateResponseSchema` | `src/models/create-ota-update-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteOtaUpdate

- **Signature**: `deleteOtaUpdate(request: OtaUpdates.DeleteOtaUpdateRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OtaUpdates.DeleteOtaUpdateError>`
- **Wire**: `DELETE /otaUpdates/{otaUpdateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `OtaUpdates.DeleteOtaUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"versionConflictException"` [409] `VersionConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OtaUpdates.DeleteOtaUpdateRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `otaUpdateId` | `path` | — | `string` | yes |
| `deleteStream` | `query` | — | `boolean` | no |
| `forceDeleteAwsJob` | `query` | `forceDeleteAWSJob` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `VersionConflictException` | `versionConflictExceptionSchema` | `src/models/version-conflict-exception.ts` |

### getOtaUpdate

- **Signature**: `getOtaUpdate(request: OtaUpdates.GetOtaUpdateRequest, options?: RequestOptions): ApiPromise<GetOtaUpdateResponse, OtaUpdates.GetOtaUpdateError>`
- **Wire**: `GET /otaUpdates/{otaUpdateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOtaUpdateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `OtaUpdates.GetOtaUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OtaUpdates.GetOtaUpdateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `otaUpdateId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOtaUpdateResponse` | `getOtaUpdateResponseSchema` | `src/models/get-ota-update-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listOtaUpdates

- **Signature**: `listOtaUpdates(request?: OtaUpdates.ListOtaUpdatesRequest, options?: RequestOptions): ApiPromise<ListOtaUpdatesResponse, OtaUpdates.ListOtaUpdatesError>`
- **Wire**: `GET /otaUpdates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListOtaUpdatesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `OtaUpdates.ListOtaUpdatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OtaUpdates.ListOtaUpdatesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `otaUpdateStatus` | `query` | `OtaUpdateStatusListOtaUpdates` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OtaUpdateStatusListOtaUpdates` | `otaUpdateStatusListOtaUpdatesSchema` | `src/models/ota-update-status-list-ota-updates.ts` |
| `ListOtaUpdatesResponse` | `listOtaUpdatesResponseSchema` | `src/models/list-ota-updates-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

