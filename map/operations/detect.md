<!-- Generated file — do not edit; regenerated with the SDK. -->

# Detect — operations

Accessor: `client.detect` · Source: `src/resources/detect.ts` · 5 operations · Request and error types: namespace `Detect`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelDetectMitigationActionsTask

- **Signature**: `cancelDetectMitigationActionsTask(request: Detect.CancelDetectMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detect.CancelDetectMitigationActionsTaskError>`
- **Wire**: `PUT /detect/mitigationactions/tasks/{taskId}/cancel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Detect.CancelDetectMitigationActionsTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detect.CancelDetectMitigationActionsTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeDetectMitigationActionsTask

- **Signature**: `describeDetectMitigationActionsTask(request: Detect.DescribeDetectMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise<DescribeDetectMitigationActionsTaskResponse, Detect.DescribeDetectMitigationActionsTaskError>`
- **Wire**: `GET /detect/mitigationactions/tasks/{taskId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDetectMitigationActionsTaskResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Detect.DescribeDetectMitigationActionsTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detect.DescribeDetectMitigationActionsTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDetectMitigationActionsTaskResponse` | `describeDetectMitigationActionsTaskResponseSchema` | `src/models/describe-detect-mitigation-actions-task-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listDetectMitigationActionsExecutions

- **Signature**: `listDetectMitigationActionsExecutions(request?: Detect.ListDetectMitigationActionsExecutionsRequest, options?: RequestOptions): ApiPromise<ListDetectMitigationActionsExecutionsResponse, Detect.ListDetectMitigationActionsExecutionsError>`
- **Wire**: `GET /detect/mitigationactions/executions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDetectMitigationActionsExecutionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Detect.ListDetectMitigationActionsExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detect.ListDetectMitigationActionsExecutionsRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `query` | `string` | no |
| `violationId` | `query` | `string` | no |
| `thingName` | `query` | `string` | no |
| `startTime` | `query` | `Date` (date-time) | no |
| `endTime` | `query` | `Date` (date-time) | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDetectMitigationActionsExecutionsResponse` | `listDetectMitigationActionsExecutionsResponseSchema` | `src/models/list-detect-mitigation-actions-executions-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### listDetectMitigationActionsTasks

- **Signature**: `listDetectMitigationActionsTasks(request: Detect.ListDetectMitigationActionsTasksRequest, options?: RequestOptions): ApiPromise<ListDetectMitigationActionsTasksResponse, Detect.ListDetectMitigationActionsTasksError>`
- **Wire**: `GET /detect/mitigationactions/tasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDetectMitigationActionsTasksResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Detect.ListDetectMitigationActionsTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detect.ListDetectMitigationActionsTasksRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `startTime` | `query` | `Date` (date-time) | yes |
| `endTime` | `query` | `Date` (date-time) | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDetectMitigationActionsTasksResponse` | `listDetectMitigationActionsTasksResponseSchema` | `src/models/list-detect-mitigation-actions-tasks-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### startDetectMitigationActionsTask

- **Signature**: `startDetectMitigationActionsTask(request: Detect.StartDetectMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise<StartDetectMitigationActionsTaskResponse, Detect.StartDetectMitigationActionsTaskError>`
- **Wire**: `PUT /detect/mitigationactions/tasks/{taskId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartDetectMitigationActionsTaskResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Detect.StartDetectMitigationActionsTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detect.StartDetectMitigationActionsTaskRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |
| `body` | `body` | `DetectMitigationactionsTasksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectMitigationactionsTasksRequest` | `detectMitigationactionsTasksRequestSchema` | `src/models/detect-mitigationactions-tasks-request.ts` |
| `StartDetectMitigationActionsTaskResponse` | `startDetectMitigationActionsTaskResponseSchema` | `src/models/start-detect-mitigation-actions-task-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |

