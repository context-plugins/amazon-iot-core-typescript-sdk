<!-- Generated file — do not edit; regenerated with the SDK. -->

# Shadows — operations

Accessor: `client.shadows` · Source: `src/resources/shadows.ts` · 3 operations · Request and error types: namespace `Shadows`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteThingShadow

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteThingShadow(request: Shadows.DeleteThingShadowRequest, options?: RequestOptions): ApiPromise<DeleteThingShadowResponse, Shadows.DeleteThingShadowError>`
- **Wire**: `DELETE /things/{thingName}/shadow`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteThingShadowResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Shadows.DeleteThingShadowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"methodNotAllowedException"` [405] `MethodNotAllowedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"unsupportedDocumentEncodingException"` [415] `UnsupportedDocumentEncodingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Shadows.DeleteThingShadowRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `name` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteThingShadowResponse` | `deleteThingShadowResponseSchema` | `src/models/delete-thing-shadow-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `MethodNotAllowedException` | `methodNotAllowedExceptionSchema` | `src/models/method-not-allowed-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `UnsupportedDocumentEncodingException` | `unsupportedDocumentEncodingExceptionSchema` | `src/models/unsupported-document-encoding-exception.ts` |

### getThingShadow

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getThingShadow(request: Shadows.GetThingShadowRequest, options?: RequestOptions): ApiPromise<GetThingShadowResponse, Shadows.GetThingShadowError>`
- **Wire**: `GET /things/{thingName}/shadow`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetThingShadowResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Shadows.GetThingShadowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"methodNotAllowedException"` [405] `MethodNotAllowedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"unsupportedDocumentEncodingException"` [415] `UnsupportedDocumentEncodingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Shadows.GetThingShadowRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `name` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetThingShadowResponse` | `getThingShadowResponseSchema` | `src/models/get-thing-shadow-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `MethodNotAllowedException` | `methodNotAllowedExceptionSchema` | `src/models/method-not-allowed-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `UnsupportedDocumentEncodingException` | `unsupportedDocumentEncodingExceptionSchema` | `src/models/unsupported-document-encoding-exception.ts` |

### updateThingShadow

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateThingShadow(request: Shadows.UpdateThingShadowRequest, options?: RequestOptions): ApiPromise<UpdateThingShadowResponse, Shadows.UpdateThingShadowError>`
- **Wire**: `POST /things/{thingName}/shadow`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateThingShadowResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Shadows.UpdateThingShadowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dataAtsIotConflictException"` [409] `DataAtsIotConflictException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"methodNotAllowedException"` [405] `MethodNotAllowedException` · `"requestEntityTooLargeException"` [413] `RequestEntityTooLargeException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"unsupportedDocumentEncodingException"` [415] `UnsupportedDocumentEncodingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Shadows.UpdateThingShadowRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `name` | `query` | `string` | no |
| `body` | `body` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateThingShadowResponse` | `updateThingShadowResponseSchema` | `src/models/update-thing-shadow-response.ts` |
| `DataAtsIotConflictException` | `dataAtsIotConflictExceptionSchema` | `src/models/data-ats-iot-conflict-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `MethodNotAllowedException` | `methodNotAllowedExceptionSchema` | `src/models/method-not-allowed-exception.ts` |
| `RequestEntityTooLargeException` | `requestEntityTooLargeExceptionSchema` | `src/models/request-entity-too-large-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `UnsupportedDocumentEncodingException` | `unsupportedDocumentEncodingExceptionSchema` | `src/models/unsupported-document-encoding-exception.ts` |

