<!-- Generated file — do not edit; regenerated with the SDK. -->

# RoleAliases — operations

Accessor: `client.roleAliases` · Source: `src/resources/role-aliases.ts` · 5 operations · Request and error types: namespace `RoleAliases`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRoleAlias

- **Signature**: `createRoleAlias(request: RoleAliases.CreateRoleAliasRequest, options?: RequestOptions): ApiPromise<CreateRoleAliasResponse, RoleAliases.CreateRoleAliasError>`
- **Wire**: `POST /role-aliases/{roleAlias}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRoleAliasResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `RoleAliases.CreateRoleAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoleAliases.CreateRoleAliasRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `roleAlias` | `path` | `string` | yes |
| `body` | `body` | `RoleAliasesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoleAliasesRequest` | `roleAliasesRequestSchema` | `src/models/role-aliases-request.ts` |
| `CreateRoleAliasResponse` | `createRoleAliasResponseSchema` | `src/models/create-role-alias-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteRoleAlias

- **Signature**: `deleteRoleAlias(request: RoleAliases.DeleteRoleAliasRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, RoleAliases.DeleteRoleAliasError>`
- **Wire**: `DELETE /role-aliases/{roleAlias}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `RoleAliases.DeleteRoleAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"deleteConflictException"` [409] `DeleteConflictException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoleAliases.DeleteRoleAliasRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `roleAlias` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteConflictException` | `deleteConflictExceptionSchema` | `src/models/delete-conflict-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### describeRoleAlias

- **Signature**: `describeRoleAlias(request: RoleAliases.DescribeRoleAliasRequest, options?: RequestOptions): ApiPromise<DescribeRoleAliasResponse, RoleAliases.DescribeRoleAliasError>`
- **Wire**: `GET /role-aliases/{roleAlias}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeRoleAliasResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `RoleAliases.DescribeRoleAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoleAliases.DescribeRoleAliasRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `roleAlias` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeRoleAliasResponse` | `describeRoleAliasResponseSchema` | `src/models/describe-role-alias-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listRoleAliases

- **Signature**: `listRoleAliases(request?: RoleAliases.ListRoleAliasesRequest, options?: RequestOptions): ApiPromise<ListRoleAliasesResponse, RoleAliases.ListRoleAliasesError>`
- **Wire**: `GET /role-aliases`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRoleAliasesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `RoleAliases.ListRoleAliasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoleAliases.ListRoleAliasesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `pageSize` | `query` | `number` | no |
| `marker` | `query` | `string` | no |
| `isAscendingOrder` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRoleAliasesResponse` | `listRoleAliasesResponseSchema` | `src/models/list-role-aliases-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateRoleAlias

- **Signature**: `updateRoleAlias(request: RoleAliases.UpdateRoleAliasRequest, options?: RequestOptions): ApiPromise<UpdateRoleAliasResponse, RoleAliases.UpdateRoleAliasError>`
- **Wire**: `PUT /role-aliases/{roleAlias}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRoleAliasResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `RoleAliases.UpdateRoleAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoleAliases.UpdateRoleAliasRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `roleAlias` | `path` | `string` | yes |
| `body` | `body` | `RoleAliasesRequestUpdateRoleAlias` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoleAliasesRequestUpdateRoleAlias` | `roleAliasesRequestUpdateRoleAliasSchema` | `src/models/role-aliases-request-update-role-alias.ts` |
| `UpdateRoleAliasResponse` | `updateRoleAliasResponseSchema` | `src/models/update-role-alias-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

