<!-- Generated file — do not edit; regenerated with the SDK. -->

# Authorizer — operations

Accessor: `client.authorizer` · Source: `src/resources/authorizer.ts` · 6 operations · Request and error types: namespace `Authorizer`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAuthorizer

- **Signature**: `createAuthorizer(request: Authorizer.CreateAuthorizerRequest, options?: RequestOptions): ApiPromise<CreateAuthorizerResponse, Authorizer.CreateAuthorizerError>`
- **Wire**: `POST /authorizer/{authorizerName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAuthorizerResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Authorizer.CreateAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authorizer.CreateAuthorizerRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `authorizerName` | `path` | `string` | yes |
| `body` | `body` | `AuthorizerRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthorizerRequest` | `authorizerRequestSchema` | `src/models/authorizer-request.ts` |
| `CreateAuthorizerResponse` | `createAuthorizerResponseSchema` | `src/models/create-authorizer-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteAuthorizer

- **Signature**: `deleteAuthorizer(request: Authorizer.DeleteAuthorizerRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Authorizer.DeleteAuthorizerError>`
- **Wire**: `DELETE /authorizer/{authorizerName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Authorizer.DeleteAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"deleteConflictException"` [409] `DeleteConflictException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authorizer.DeleteAuthorizerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `authorizerName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteConflictException` | `deleteConflictExceptionSchema` | `src/models/delete-conflict-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### describeAuthorizer

- **Signature**: `describeAuthorizer(request: Authorizer.DescribeAuthorizerRequest, options?: RequestOptions): ApiPromise<DescribeAuthorizerResponse, Authorizer.DescribeAuthorizerError>`
- **Wire**: `GET /authorizer/{authorizerName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAuthorizerResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Authorizer.DescribeAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authorizer.DescribeAuthorizerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `authorizerName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAuthorizerResponse` | `describeAuthorizerResponseSchema` | `src/models/describe-authorizer-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listAuthorizers

- **Signature**: `listAuthorizers(request?: Authorizer.ListAuthorizersRequest, options?: RequestOptions): ApiPromise<ListAuthorizersResponse, Authorizer.ListAuthorizersError>`
- **Wire**: `GET /authorizers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAuthorizersResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Authorizer.ListAuthorizersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authorizer.ListAuthorizersRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `pageSize` | `query` | `number` | no |
| `marker` | `query` | `string` | no |
| `isAscendingOrder` | `query` | `boolean` | no |
| `status` | `query` | `StatusListAuthorizers` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListAuthorizers` | `statusListAuthorizersSchema` | `src/models/status-list-authorizers.ts` |
| `ListAuthorizersResponse` | `listAuthorizersResponseSchema` | `src/models/list-authorizers-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### testInvokeAuthorizer

- **Signature**: `testInvokeAuthorizer(request: Authorizer.TestInvokeAuthorizerRequest, options?: RequestOptions): ApiPromise<TestInvokeAuthorizerResponse, Authorizer.TestInvokeAuthorizerError>`
- **Wire**: `POST /authorizer/{authorizerName}/test`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TestInvokeAuthorizerResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Authorizer.TestInvokeAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authorizer.TestInvokeAuthorizerRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `authorizerName` | `path` | `string` | yes |
| `body` | `body` | `AuthorizerTestRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthorizerTestRequest` | `authorizerTestRequestSchema` | `src/models/authorizer-test-request.ts` |
| `TestInvokeAuthorizerResponse` | `testInvokeAuthorizerResponseSchema` | `src/models/test-invoke-authorizer-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateAuthorizer

- **Signature**: `updateAuthorizer(request: Authorizer.UpdateAuthorizerRequest, options?: RequestOptions): ApiPromise<UpdateAuthorizerResponse, Authorizer.UpdateAuthorizerError>`
- **Wire**: `PUT /authorizer/{authorizerName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAuthorizerResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Authorizer.UpdateAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authorizer.UpdateAuthorizerRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `authorizerName` | `path` | `string` | yes |
| `body` | `body` | `AuthorizerRequestUpdateAuthorizer` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthorizerRequestUpdateAuthorizer` | `authorizerRequestUpdateAuthorizerSchema` | `src/models/authorizer-request-update-authorizer.ts` |
| `UpdateAuthorizerResponse` | `updateAuthorizerResponseSchema` | `src/models/update-authorizer-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

