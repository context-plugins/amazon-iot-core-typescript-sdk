<!-- Generated file — do not edit; regenerated with the SDK. -->

# ActiveViolations — operations

Accessor: `client.activeViolations` · Source: `src/resources/active-violations.ts` · 1 operation · Request and error types: namespace `ActiveViolations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listActiveViolations

- **Signature**: `listActiveViolations(request?: ActiveViolations.ListActiveViolationsRequest, options?: RequestOptions): ApiPromise<ListActiveViolationsResponse, ActiveViolations.ListActiveViolationsError>`
- **Wire**: `GET /active-violations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListActiveViolationsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ActiveViolations.ListActiveViolationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ActiveViolations.ListActiveViolationsRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `query` | `string` | no |
| `securityProfileName` | `query` | `string` | no |
| `behaviorCriteriaType` | `query` | `BehaviorCriteriaType` | no |
| `listSuppressedAlerts` | `query` | `boolean` | no |
| `verificationState` | `query` | `VerificationStateListActiveViolations` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BehaviorCriteriaType` | `behaviorCriteriaTypeSchema` | `src/models/behavior-criteria-type.ts` |
| `VerificationStateListActiveViolations` | `verificationStateListActiveViolationsSchema` | `src/models/verification-state-list-active-violations.ts` |
| `ListActiveViolationsResponse` | `listActiveViolationsResponseSchema` | `src/models/list-active-violations-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

