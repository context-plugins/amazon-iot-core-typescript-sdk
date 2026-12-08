<!-- Generated file — do not edit; regenerated with the SDK. -->

# ThingRegistrationTasks — operations

Accessor: `client.thingRegistrationTasks` · Source: `src/resources/thing-registration-tasks.ts` · 5 operations · Request and error types: namespace `ThingRegistrationTasks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeThingRegistrationTask

- **Signature**: `describeThingRegistrationTask(request: ThingRegistrationTasks.DescribeThingRegistrationTaskRequest, options?: RequestOptions): ApiPromise<DescribeThingRegistrationTaskResponse, ThingRegistrationTasks.DescribeThingRegistrationTaskError>`
- **Wire**: `GET /thing-registration-tasks/{taskId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeThingRegistrationTaskResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingRegistrationTasks.DescribeThingRegistrationTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingRegistrationTasks.DescribeThingRegistrationTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeThingRegistrationTaskResponse` | `describeThingRegistrationTaskResponseSchema` | `src/models/describe-thing-registration-task-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listThingRegistrationTaskReports

- **Signature**: `listThingRegistrationTaskReports(request: ThingRegistrationTasks.ListThingRegistrationTaskReportsRequest, options?: RequestOptions): ApiPromise<ListThingRegistrationTaskReportsResponse, ThingRegistrationTasks.ListThingRegistrationTaskReportsError>`
- **Wire**: `GET /thing-registration-tasks/{taskId}/reports`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingRegistrationTaskReportsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingRegistrationTasks.ListThingRegistrationTaskReportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingRegistrationTasks.ListThingRegistrationTaskReportsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |
| `reportType` | `query` | `ReportTypeListThingRegistrationTaskReports` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportTypeListThingRegistrationTaskReports` | `reportTypeListThingRegistrationTaskReportsSchema` | `src/models/report-type-list-thing-registration-task-reports.ts` |
| `ListThingRegistrationTaskReportsResponse` | `listThingRegistrationTaskReportsResponseSchema` | `src/models/list-thing-registration-task-reports-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listThingRegistrationTasks

- **Signature**: `listThingRegistrationTasks(request?: ThingRegistrationTasks.ListThingRegistrationTasksRequest, options?: RequestOptions): ApiPromise<ListThingRegistrationTasksResponse, ThingRegistrationTasks.ListThingRegistrationTasksError>`
- **Wire**: `GET /thing-registration-tasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingRegistrationTasksResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingRegistrationTasks.ListThingRegistrationTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingRegistrationTasks.ListThingRegistrationTasksRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `status` | `query` | `StatusListThingRegistrationTasks` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListThingRegistrationTasks` | `statusListThingRegistrationTasksSchema` | `src/models/status-list-thing-registration-tasks.ts` |
| `ListThingRegistrationTasksResponse` | `listThingRegistrationTasksResponseSchema` | `src/models/list-thing-registration-tasks-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### startThingRegistrationTask

- **Signature**: `startThingRegistrationTask(request?: ThingRegistrationTasks.StartThingRegistrationTaskRequest, options?: RequestOptions): ApiPromise<StartThingRegistrationTaskResponse, ThingRegistrationTasks.StartThingRegistrationTaskError>`
- **Wire**: `POST /thing-registration-tasks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartThingRegistrationTaskResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingRegistrationTasks.StartThingRegistrationTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingRegistrationTasks.StartThingRegistrationTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ThingRegistrationTasksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingRegistrationTasksRequest` | `thingRegistrationTasksRequestSchema` | `src/models/thing-registration-tasks-request.ts` |
| `StartThingRegistrationTaskResponse` | `startThingRegistrationTaskResponseSchema` | `src/models/start-thing-registration-task-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### stopThingRegistrationTask

- **Signature**: `stopThingRegistrationTask(request: ThingRegistrationTasks.StopThingRegistrationTaskRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ThingRegistrationTasks.StopThingRegistrationTaskError>`
- **Wire**: `PUT /thing-registration-tasks/{taskId}/cancel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingRegistrationTasks.StopThingRegistrationTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingRegistrationTasks.StopThingRegistrationTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

