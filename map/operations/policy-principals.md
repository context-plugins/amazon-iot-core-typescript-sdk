<!-- Generated file — do not edit; regenerated with the SDK. -->

# PolicyPrincipals — operations

Accessor: `client.policyPrincipals` · Source: `src/resources/policy-principals.ts` · 1 operation · Request and error types: namespace `PolicyPrincipals`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listPolicyPrincipals

- **Signature**: `listPolicyPrincipals(request: PolicyPrincipals.ListPolicyPrincipalsRequest, options?: RequestOptions): ApiPromise<ListPolicyPrincipalsResponse, PolicyPrincipals.ListPolicyPrincipalsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /policy-principals`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPolicyPrincipalsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `PolicyPrincipals.ListPolicyPrincipalsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyPrincipals.ListPolicyPrincipalsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `marker` | `query` | — | `string` | no |
| `pageSize` | `query` | — | `number` | no |
| `isAscendingOrder` | `query` | — | `boolean` | no |
| `xAmznIotPolicy` | `header` | `x-amzn-iot-policy` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPolicyPrincipalsResponse` | `listPolicyPrincipalsResponseSchema` | `src/models/list-policy-principals-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

