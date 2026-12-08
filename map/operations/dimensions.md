<!-- Generated file — do not edit; regenerated with the SDK. -->

# Dimensions — operations

Accessor: `client.dimensions` · Source: `src/resources/dimensions.ts` · 5 operations · Request and error types: namespace `Dimensions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDimension

- **Signature**: `createDimension(request: Dimensions.CreateDimensionRequest, options?: RequestOptions): ApiPromise<CreateDimensionResponse, Dimensions.CreateDimensionError>`
- **Wire**: `POST /dimensions/{name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDimensionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Dimensions.CreateDimensionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dimensions.CreateDimensionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |
| `body` | `body` | `DimensionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DimensionsRequest` | `dimensionsRequestSchema` | `src/models/dimensions-request.ts` |
| `CreateDimensionResponse` | `createDimensionResponseSchema` | `src/models/create-dimension-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |

### deleteDimension

- **Signature**: `deleteDimension(request: Dimensions.DeleteDimensionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Dimensions.DeleteDimensionError>`
- **Wire**: `DELETE /dimensions/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Dimensions.DeleteDimensionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dimensions.DeleteDimensionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### describeDimension

- **Signature**: `describeDimension(request: Dimensions.DescribeDimensionRequest, options?: RequestOptions): ApiPromise<DescribeDimensionResponse, Dimensions.DescribeDimensionError>`
- **Wire**: `GET /dimensions/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDimensionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Dimensions.DescribeDimensionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dimensions.DescribeDimensionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDimensionResponse` | `describeDimensionResponseSchema` | `src/models/describe-dimension-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listDimensions

- **Signature**: `listDimensions(request?: Dimensions.ListDimensionsRequest, options?: RequestOptions): ApiPromise<ListDimensionsResponse, Dimensions.ListDimensionsError>`
- **Wire**: `GET /dimensions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDimensionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Dimensions.ListDimensionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dimensions.ListDimensionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDimensionsResponse` | `listDimensionsResponseSchema` | `src/models/list-dimensions-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### updateDimension

- **Signature**: `updateDimension(request: Dimensions.UpdateDimensionRequest, options?: RequestOptions): ApiPromise<UpdateDimensionResponse, Dimensions.UpdateDimensionError>`
- **Wire**: `PATCH /dimensions/{name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDimensionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Dimensions.UpdateDimensionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dimensions.UpdateDimensionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |
| `body` | `body` | `DimensionsRequestUpdateDimension` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DimensionsRequestUpdateDimension` | `dimensionsRequestUpdateDimensionSchema` | `src/models/dimensions-request-update-dimension.ts` |
| `UpdateDimensionResponse` | `updateDimensionResponseSchema` | `src/models/update-dimension-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

