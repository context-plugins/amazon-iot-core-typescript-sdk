<!-- Generated file — do not edit; regenerated with the SDK. -->

# EffectivePolicies — operations

Accessor: `client.effectivePolicies` · Source: `src/resources/effective-policies.ts` · 1 operation · Request and error types: namespace `EffectivePolicies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getEffectivePolicies

- **Signature**: `getEffectivePolicies(request?: EffectivePolicies.GetEffectivePoliciesRequest, options?: RequestOptions): ApiPromise<GetEffectivePoliciesResponse, EffectivePolicies.GetEffectivePoliciesError>`
- **Wire**: `POST /effective-policies`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetEffectivePoliciesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `EffectivePolicies.GetEffectivePoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EffectivePolicies.GetEffectivePoliciesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `query` | `string` | no |
| `body` | `body` | `EffectivePoliciesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EffectivePoliciesRequest` | `effectivePoliciesRequestSchema` | `src/models/effective-policies-request.ts` |
| `GetEffectivePoliciesResponse` | `getEffectivePoliciesResponseSchema` | `src/models/get-effective-policies-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

