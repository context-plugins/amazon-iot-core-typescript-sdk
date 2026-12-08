<!-- Generated file — do not edit; regenerated with the SDK. -->

# Violations — operations

Accessor: `client.violations` · Source: `src/resources/violations.ts` · 1 operation · Request and error types: namespace `Violations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### putVerificationStateOnViolation

- **Signature**: `putVerificationStateOnViolation(request: Violations.PutVerificationStateOnViolationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Violations.PutVerificationStateOnViolationError>`
- **Wire**: `POST /violations/verification-state/{violationId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Violations.PutVerificationStateOnViolationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Violations.PutVerificationStateOnViolationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `violationId` | `path` | `string` | yes |
| `body` | `body` | `ViolationsVerificationStateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ViolationsVerificationStateRequest` | `violationsVerificationStateRequestSchema` | `src/models/violations-verification-state-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

