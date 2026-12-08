<!-- Generated file — do not edit; regenerated with the SDK. -->

# TargetPolicies — operations

Accessor: `client.targetPolicies` · Source: `src/resources/target-policies.ts` · 2 operations · Request and error types: namespace `TargetPolicies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachPolicy

- **Signature**: `attachPolicy(request: TargetPolicies.AttachPolicyRequest, options?: RequestOptions): ApiPromise<string, TargetPolicies.AttachPolicyError>`
- **Wire**: `PUT /target-policies/{policyName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `TargetPolicies.AttachPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TargetPolicies.AttachPolicyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |
| `body` | `body` | `TargetPoliciesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TargetPoliciesRequest` | `targetPoliciesRequestSchema` | `src/models/target-policies-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### detachPolicy

- **Signature**: `detachPolicy(request: TargetPolicies.DetachPolicyRequest, options?: RequestOptions): ApiPromise<string, TargetPolicies.DetachPolicyError>`
- **Wire**: `POST /target-policies/{policyName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `TargetPolicies.DetachPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TargetPolicies.DetachPolicyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |
| `body` | `body` | `TargetPoliciesRequestDetachPolicy` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TargetPoliciesRequestDetachPolicy` | `targetPoliciesRequestDetachPolicySchema` | `src/models/target-policies-request-detach-policy.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

