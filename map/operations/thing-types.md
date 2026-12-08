<!-- Generated file — do not edit; regenerated with the SDK. -->

# ThingTypes — operations

Accessor: `client.thingTypes` · Source: `src/resources/thing-types.ts` · 6 operations · Request and error types: namespace `ThingTypes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createThingType

- **Signature**: `createThingType(request: ThingTypes.CreateThingTypeRequest, options?: RequestOptions): ApiPromise<CreateThingTypeResponse, ThingTypes.CreateThingTypeError>`
- **Wire**: `POST /thing-types/{thingTypeName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateThingTypeResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingTypes.CreateThingTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingTypes.CreateThingTypeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingTypeName` | `path` | `string` | yes |
| `body` | `body` | `ThingTypesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingTypesRequest` | `thingTypesRequestSchema` | `src/models/thing-types-request.ts` |
| `CreateThingTypeResponse` | `createThingTypeResponseSchema` | `src/models/create-thing-type-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteThingType

- **Signature**: `deleteThingType(request: ThingTypes.DeleteThingTypeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ThingTypes.DeleteThingTypeError>`
- **Wire**: `DELETE /thing-types/{thingTypeName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingTypes.DeleteThingTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingTypes.DeleteThingTypeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingTypeName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deprecateThingType

- **Signature**: `deprecateThingType(request: ThingTypes.DeprecateThingTypeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ThingTypes.DeprecateThingTypeError>`
- **Wire**: `POST /thing-types/{thingTypeName}/deprecate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingTypes.DeprecateThingTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingTypes.DeprecateThingTypeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingTypeName` | `path` | `string` | yes |
| `body` | `body` | `ThingTypesDeprecateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingTypesDeprecateRequest` | `thingTypesDeprecateRequestSchema` | `src/models/thing-types-deprecate-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### describeThingType

- **Signature**: `describeThingType(request: ThingTypes.DescribeThingTypeRequest, options?: RequestOptions): ApiPromise<DescribeThingTypeResponse, ThingTypes.DescribeThingTypeError>`
- **Wire**: `GET /thing-types/{thingTypeName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeThingTypeResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingTypes.DescribeThingTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingTypes.DescribeThingTypeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingTypeName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeThingTypeResponse` | `describeThingTypeResponseSchema` | `src/models/describe-thing-type-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listThingTypes

- **Signature**: `listThingTypes(request?: ThingTypes.ListThingTypesRequest, options?: RequestOptions): ApiPromise<ListThingTypesResponse, ThingTypes.ListThingTypesError>`
- **Wire**: `GET /thing-types`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingTypesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingTypes.ListThingTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingTypes.ListThingTypesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `thingTypeName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThingTypesResponse` | `listThingTypesResponseSchema` | `src/models/list-thing-types-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateThingType

- **Signature**: `updateThingType(request: ThingTypes.UpdateThingTypeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ThingTypes.UpdateThingTypeError>`
- **Wire**: `PATCH /thing-types/{thingTypeName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingTypes.UpdateThingTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingTypes.UpdateThingTypeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingTypeName` | `path` | `string` | yes |
| `body` | `body` | `ThingTypesRequestUpdateThingType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingTypesRequestUpdateThingType` | `thingTypesRequestUpdateThingTypeSchema` | `src/models/thing-types-request-update-thing-type.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

