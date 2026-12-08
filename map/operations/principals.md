<!-- Generated file — do not edit; regenerated with the SDK. -->

# Principals — operations

Accessor: `client.principals` · Source: `src/resources/principals.ts` · 5 operations · Request and error types: namespace `Principals`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachThingPrincipal

- **Signature**: `attachThingPrincipal(request: Principals.AttachThingPrincipalRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Principals.AttachThingPrincipalError>`
- **Wire**: `PUT /things/{thingName}/principals`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Principals.AttachThingPrincipalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Principals.AttachThingPrincipalRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | — | `string` | yes |
| `thingPrincipalType` | `query` | — | `ThingPrincipalTypeVariantDzwner` | no |
| `xAmznPrincipal` | `header` | `x-amzn-principal` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingPrincipalTypeVariantDzwner` | `thingPrincipalTypeVariantDzwnerSchema` | `src/models/thing-principal-type-variant-dzwner.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### detachThingPrincipal

- **Signature**: `detachThingPrincipal(request: Principals.DetachThingPrincipalRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Principals.DetachThingPrincipalError>`
- **Wire**: `DELETE /things/{thingName}/principals`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Principals.DetachThingPrincipalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Principals.DetachThingPrincipalRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | — | `string` | yes |
| `xAmznPrincipal` | `header` | `x-amzn-principal` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listPrincipalThings

- **Signature**: `listPrincipalThings(request: Principals.ListPrincipalThingsRequest, options?: RequestOptions): ApiPromise<ListPrincipalThingsResponse, Principals.ListPrincipalThingsError>`
- **Wire**: `GET /principals/things`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPrincipalThingsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Principals.ListPrincipalThingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Principals.ListPrincipalThingsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `xAmznPrincipal` | `header` | `x-amzn-principal` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPrincipalThingsResponse` | `listPrincipalThingsResponseSchema` | `src/models/list-principal-things-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listPrincipalThingsV2

- **Signature**: `listPrincipalThingsV2(request: Principals.ListPrincipalThingsV2Request, options?: RequestOptions): ApiPromise<ListPrincipalThingsV2Response, Principals.ListPrincipalThingsV2Error>`
- **Wire**: `GET /principals/things-v2`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPrincipalThingsV2Response`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Principals.ListPrincipalThingsV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Principals.ListPrincipalThingsV2Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `thingPrincipalType` | `query` | — | `ThingPrincipalTypeVariantDzwner` | no |
| `xAmznPrincipal` | `header` | `x-amzn-principal` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingPrincipalTypeVariantDzwner` | `thingPrincipalTypeVariantDzwnerSchema` | `src/models/thing-principal-type-variant-dzwner.ts` |
| `ListPrincipalThingsV2Response` | `listPrincipalThingsV2ResponseSchema` | `src/models/list-principal-things-v2-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listThingPrincipals

- **Signature**: `listThingPrincipals(request: Principals.ListThingPrincipalsRequest, options?: RequestOptions): ApiPromise<ListThingPrincipalsResponse, Principals.ListThingPrincipalsError>`
- **Wire**: `GET /things/{thingName}/principals`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingPrincipalsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Principals.ListThingPrincipalsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Principals.ListThingPrincipalsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThingPrincipalsResponse` | `listThingPrincipalsResponseSchema` | `src/models/list-thing-principals-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

