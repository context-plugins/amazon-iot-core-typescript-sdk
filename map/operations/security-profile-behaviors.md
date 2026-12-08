<!-- Generated file — do not edit; regenerated with the SDK. -->

# SecurityProfileBehaviors — operations

Accessor: `client.securityProfileBehaviors` · Source: `src/resources/security-profile-behaviors.ts` · 1 operation · Request and error types: namespace `SecurityProfileBehaviors`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### validateSecurityProfileBehaviors

- **Signature**: `validateSecurityProfileBehaviors(request?: SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsRequest, options?: RequestOptions): ApiPromise<ValidateSecurityProfileBehaviorsResponse, SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsError>`
- **Wire**: `POST /security-profile-behaviors/validate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ValidateSecurityProfileBehaviorsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SecurityProfileBehaviorsValidateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SecurityProfileBehaviorsValidateRequest` | `securityProfileBehaviorsValidateRequestSchema` | `src/models/security-profile-behaviors-validate-request.ts` |
| `ValidateSecurityProfileBehaviorsResponse` | `validateSecurityProfileBehaviorsResponseSchema` | `src/models/validate-security-profile-behaviors-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

