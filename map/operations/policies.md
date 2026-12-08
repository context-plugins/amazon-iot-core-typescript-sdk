<!-- Generated file — do not edit; regenerated with the SDK. -->

# Policies — operations

Accessor: `client.policies` · Source: `src/resources/policies.ts` · 9 operations · Request and error types: namespace `Policies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPolicy

- **Signature**: `createPolicy(request: Policies.CreatePolicyRequest, options?: RequestOptions): ApiPromise<CreatePolicyResponse, Policies.CreatePolicyError>`
- **Wire**: `POST /policies/{policyName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePolicyResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Policies.CreatePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.CreatePolicyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |
| `body` | `body` | `PoliciesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PoliciesRequest` | `policiesRequestSchema` | `src/models/policies-request.ts` |
| `CreatePolicyResponse` | `createPolicyResponseSchema` | `src/models/create-policy-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createPolicyVersion

- **Signature**: `createPolicyVersion(request: Policies.CreatePolicyVersionRequest, options?: RequestOptions): ApiPromise<CreatePolicyVersionResponse, Policies.CreatePolicyVersionError>`
- **Wire**: `POST /policies/{policyName}/version`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePolicyVersionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Policies.CreatePolicyVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"versionsLimitExceededException"` [409] `VersionsLimitExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.CreatePolicyVersionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |
| `setAsDefault` | `query` | `boolean` | no |
| `body` | `body` | `PoliciesVersionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PoliciesVersionRequest` | `policiesVersionRequestSchema` | `src/models/policies-version-request.ts` |
| `CreatePolicyVersionResponse` | `createPolicyVersionResponseSchema` | `src/models/create-policy-version-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `VersionsLimitExceededException` | `versionsLimitExceededExceptionSchema` | `src/models/versions-limit-exceeded-exception.ts` |

### deletePolicy

- **Signature**: `deletePolicy(request: Policies.DeletePolicyRequest, options?: RequestOptions): ApiPromise<string, Policies.DeletePolicyError>`
- **Wire**: `DELETE /policies/{policyName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Policies.DeletePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"deleteConflictException"` [409] `DeleteConflictException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.DeletePolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteConflictException` | `deleteConflictExceptionSchema` | `src/models/delete-conflict-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deletePolicyVersion

- **Signature**: `deletePolicyVersion(request: Policies.DeletePolicyVersionRequest, options?: RequestOptions): ApiPromise<string, Policies.DeletePolicyVersionError>`
- **Wire**: `DELETE /policies/{policyName}/version/{policyVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Policies.DeletePolicyVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"deleteConflictException"` [409] `DeleteConflictException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.DeletePolicyVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |
| `policyVersionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteConflictException` | `deleteConflictExceptionSchema` | `src/models/delete-conflict-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getPolicy

- **Signature**: `getPolicy(request: Policies.GetPolicyRequest, options?: RequestOptions): ApiPromise<GetPolicyResponse, Policies.GetPolicyError>`
- **Wire**: `GET /policies/{policyName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPolicyResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Policies.GetPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.GetPolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPolicyResponse` | `getPolicyResponseSchema` | `src/models/get-policy-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getPolicyVersion

- **Signature**: `getPolicyVersion(request: Policies.GetPolicyVersionRequest, options?: RequestOptions): ApiPromise<GetPolicyVersionResponse, Policies.GetPolicyVersionError>`
- **Wire**: `GET /policies/{policyName}/version/{policyVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPolicyVersionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Policies.GetPolicyVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.GetPolicyVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |
| `policyVersionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPolicyVersionResponse` | `getPolicyVersionResponseSchema` | `src/models/get-policy-version-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listPolicies

- **Signature**: `listPolicies(request?: Policies.ListPoliciesRequest, options?: RequestOptions): ApiPromise<ListPoliciesResponse, Policies.ListPoliciesError>`
- **Wire**: `GET /policies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPoliciesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Policies.ListPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.ListPoliciesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `marker` | `query` | `string` | no |
| `pageSize` | `query` | `number` | no |
| `isAscendingOrder` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPoliciesResponse` | `listPoliciesResponseSchema` | `src/models/list-policies-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listPolicyVersions

- **Signature**: `listPolicyVersions(request: Policies.ListPolicyVersionsRequest, options?: RequestOptions): ApiPromise<ListPolicyVersionsResponse, Policies.ListPolicyVersionsError>`
- **Wire**: `GET /policies/{policyName}/version`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPolicyVersionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Policies.ListPolicyVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.ListPolicyVersionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPolicyVersionsResponse` | `listPolicyVersionsResponseSchema` | `src/models/list-policy-versions-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### setDefaultPolicyVersion

- **Signature**: `setDefaultPolicyVersion(request: Policies.SetDefaultPolicyVersionRequest, options?: RequestOptions): ApiPromise<string, Policies.SetDefaultPolicyVersionError>`
- **Wire**: `PATCH /policies/{policyName}/version/{policyVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Policies.SetDefaultPolicyVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.SetDefaultPolicyVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |
| `policyVersionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

