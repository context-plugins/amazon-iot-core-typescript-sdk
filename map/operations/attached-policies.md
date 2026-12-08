<!-- Generated file — do not edit; regenerated with the SDK. -->

# AttachedPolicies — operations

Accessor: `client.attachedPolicies` · Source: `src/resources/attached-policies.ts` · 1 operation · Request and error types: namespace `AttachedPolicies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listAttachedPolicies

- **Signature**: `listAttachedPolicies(request: AttachedPolicies.ListAttachedPoliciesRequest, options?: RequestOptions): ApiPromise<ListAttachedPoliciesResponse, AttachedPolicies.ListAttachedPoliciesError>`
- **Wire**: `POST /attached-policies/{target}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAttachedPoliciesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `AttachedPolicies.ListAttachedPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AttachedPolicies.ListAttachedPoliciesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `target` | `path` | `string` | yes |
| `recursive` | `query` | `boolean` | no |
| `marker` | `query` | `string` | no |
| `pageSize` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAttachedPoliciesResponse` | `listAttachedPoliciesResponseSchema` | `src/models/list-attached-policies-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

