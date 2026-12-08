<!-- Generated file — do not edit; regenerated with the SDK. -->

# ViolationEvents — operations

Accessor: `client.violationEvents` · Source: `src/resources/violation-events.ts` · 1 operation · Request and error types: namespace `ViolationEvents`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listViolationEvents

- **Signature**: `listViolationEvents(request: ViolationEvents.ListViolationEventsRequest, options?: RequestOptions): ApiPromise<ListViolationEventsResponse, ViolationEvents.ListViolationEventsError>`
- **Wire**: `GET /violation-events`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListViolationEventsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ViolationEvents.ListViolationEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ViolationEvents.ListViolationEventsRequest` (9):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `startTime` | `query` | `Date` (date-time) | yes |
| `endTime` | `query` | `Date` (date-time) | yes |
| `thingName` | `query` | `string` | no |
| `securityProfileName` | `query` | `string` | no |
| `behaviorCriteriaType` | `query` | `BehaviorCriteriaType` | no |
| `listSuppressedAlerts` | `query` | `boolean` | no |
| `verificationState` | `query` | `VerificationStateListViolationEvents` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BehaviorCriteriaType` | `behaviorCriteriaTypeSchema` | `src/models/behavior-criteria-type.ts` |
| `VerificationStateListViolationEvents` | `verificationStateListViolationEventsSchema` | `src/models/verification-state-list-violation-events.ts` |
| `ListViolationEventsResponse` | `listViolationEventsResponseSchema` | `src/models/list-violation-events-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

