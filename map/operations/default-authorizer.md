<!-- Generated file — do not edit; regenerated with the SDK. -->

# DefaultAuthorizer — operations

Accessor: `client.defaultAuthorizer` · Source: `src/resources/default-authorizer.ts` · 3 operations · Request and error types: namespace `DefaultAuthorizer`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### clearDefaultAuthorizer

- **Signature**: `clearDefaultAuthorizer(options?: RequestOptions): ApiPromise<Record<string, unknown>, DefaultAuthorizer.ClearDefaultAuthorizerError>`
- **Wire**: `DELETE /default-authorizer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `DefaultAuthorizer.ClearDefaultAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### describeDefaultAuthorizer

- **Signature**: `describeDefaultAuthorizer(options?: RequestOptions): ApiPromise<DescribeDefaultAuthorizerResponse, DefaultAuthorizer.DescribeDefaultAuthorizerError>`
- **Wire**: `GET /default-authorizer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDefaultAuthorizerResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `DefaultAuthorizer.DescribeDefaultAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDefaultAuthorizerResponse` | `describeDefaultAuthorizerResponseSchema` | `src/models/describe-default-authorizer-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### setDefaultAuthorizer

- **Signature**: `setDefaultAuthorizer(request?: DefaultAuthorizer.SetDefaultAuthorizerRequest, options?: RequestOptions): ApiPromise<SetDefaultAuthorizerResponse, DefaultAuthorizer.SetDefaultAuthorizerError>`
- **Wire**: `POST /default-authorizer`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SetDefaultAuthorizerResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `DefaultAuthorizer.SetDefaultAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DefaultAuthorizer.SetDefaultAuthorizerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DefaultAuthorizerRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DefaultAuthorizerRequest` | `defaultAuthorizerRequestSchema` | `src/models/default-authorizer-request.ts` |
| `SetDefaultAuthorizerResponse` | `setDefaultAuthorizerResponseSchema` | `src/models/set-default-authorizer-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

