<!-- Generated file — do not edit; regenerated with the SDK. -->

# Jobs — operations

Accessor: `client.jobs` · Source: `src/resources/jobs.ts` · 13 operations · Request and error types: namespace `Jobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateTargetsWithJob

- **Signature**: `associateTargetsWithJob(request: Jobs.AssociateTargetsWithJobRequest, options?: RequestOptions): ApiPromise<AssociateTargetsWithJobResponse, Jobs.AssociateTargetsWithJobError>`
- **Wire**: `POST /jobs/{jobId}/targets`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateTargetsWithJobResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Jobs.AssociateTargetsWithJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.AssociateTargetsWithJobRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `namespaceId` | `query` | `string` | no |
| `body` | `body` | `JobsTargetsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobsTargetsRequest` | `jobsTargetsRequestSchema` | `src/models/jobs-targets-request.ts` |
| `AssociateTargetsWithJobResponse` | `associateTargetsWithJobResponseSchema` | `src/models/associate-targets-with-job-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### cancelJob

- **Signature**: `cancelJob(request: Jobs.CancelJobRequest, options?: RequestOptions): ApiPromise<CancelJobResponse, Jobs.CancelJobError>`
- **Wire**: `PUT /jobs/{jobId}/cancel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelJobResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Jobs.CancelJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.CancelJobRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `force` | `query` | `boolean` | no |
| `body` | `body` | `JobsCancelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobsCancelRequest` | `jobsCancelRequestSchema` | `src/models/jobs-cancel-request.ts` |
| `CancelJobResponse` | `cancelJobResponseSchema` | `src/models/cancel-job-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### createJob

- **Signature**: `createJob(request: Jobs.CreateJobRequest, options?: RequestOptions): ApiPromise<CreateJobResponse, Jobs.CreateJobError>`
- **Wire**: `PUT /jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateJobResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Jobs.CreateJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.CreateJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `body` | `body` | `JobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobsRequest` | `jobsRequestSchema` | `src/models/jobs-request.ts` |
| `CreateJobResponse` | `createJobResponseSchema` | `src/models/create-job-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### deleteJob

- **Signature**: `deleteJob(request: Jobs.DeleteJobRequest, options?: RequestOptions): ApiPromise<string, Jobs.DeleteJobError>`
- **Wire**: `DELETE /jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Jobs.DeleteJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"invalidStateTransitionException"` [409] `InvalidStateTransitionException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.DeleteJobRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `force` | `query` | `boolean` | no |
| `namespaceId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `InvalidStateTransitionException` | `invalidStateTransitionExceptionSchema` | `src/models/invalid-state-transition-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### describeJob

- **Signature**: `describeJob(request: Jobs.DescribeJobRequest, options?: RequestOptions): ApiPromise<DescribeJobResponse, Jobs.DescribeJobError>`
- **Wire**: `GET /jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeJobResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Jobs.DescribeJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.DescribeJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `beforeSubstitution` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeJobResponse` | `describeJobResponseSchema` | `src/models/describe-job-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### describeJobExecution

- **Signature**: `describeJobExecution(request: Jobs.DescribeJobExecutionRequest, options?: RequestOptions): ApiPromise<DescribeJobExecutionResponse, Jobs.DescribeJobExecutionError>`
- **Wire**: `GET /things/{thingName}/jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeJobExecutionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Jobs.DescribeJobExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.DescribeJobExecutionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `thingName` | `path` | `string` | yes |
| `executionNumber` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeJobExecutionResponse` | `describeJobExecutionResponseSchema` | `src/models/describe-job-execution-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### getJobDocument

- **Signature**: `getJobDocument(request: Jobs.GetJobDocumentRequest, options?: RequestOptions): ApiPromise<GetJobDocumentResponse, Jobs.GetJobDocumentError>`
- **Wire**: `GET /jobs/{jobId}/job-document`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetJobDocumentResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Jobs.GetJobDocumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.GetJobDocumentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `beforeSubstitution` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetJobDocumentResponse` | `getJobDocumentResponseSchema` | `src/models/get-job-document-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### listJobExecutionsForJob

- **Signature**: `listJobExecutionsForJob(request: Jobs.ListJobExecutionsForJobRequest, options?: RequestOptions): ApiPromise<ListJobExecutionsForJobResponse, Jobs.ListJobExecutionsForJobError>`
- **Wire**: `GET /jobs/{jobId}/things`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobExecutionsForJobResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Jobs.ListJobExecutionsForJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.ListJobExecutionsForJobRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `status` | `query` | `StatusVariantKeydvk` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusVariantKeydvk` | `statusVariantKeydvkSchema` | `src/models/status-variant-keydvk.ts` |
| `ListJobExecutionsForJobResponse` | `listJobExecutionsForJobResponseSchema` | `src/models/list-job-executions-for-job-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### listJobExecutionsForThing

- **Signature**: `listJobExecutionsForThing(request: Jobs.ListJobExecutionsForThingRequest, options?: RequestOptions): ApiPromise<ListJobExecutionsForThingResponse, Jobs.ListJobExecutionsForThingError>`
- **Wire**: `GET /things/{thingName}/jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobExecutionsForThingResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Jobs.ListJobExecutionsForThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.ListJobExecutionsForThingRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `status` | `query` | `StatusVariantKeydvk` | no |
| `namespaceId` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `jobId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusVariantKeydvk` | `statusVariantKeydvkSchema` | `src/models/status-variant-keydvk.ts` |
| `ListJobExecutionsForThingResponse` | `listJobExecutionsForThingResponseSchema` | `src/models/list-job-executions-for-thing-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### listJobs

- **Signature**: `listJobs(request?: Jobs.ListJobsRequest, options?: RequestOptions): ApiPromise<ListJobsResponse, Jobs.ListJobsError>`
- **Wire**: `GET /jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Jobs.ListJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.ListJobsRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `status` | `query` | `StatusListJobs` | no |
| `targetSelection` | `query` | `TargetSelectionListJobs` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `thingGroupName` | `query` | `string` | no |
| `thingGroupId` | `query` | `string` | no |
| `namespaceId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListJobs` | `statusListJobsSchema` | `src/models/status-list-jobs.ts` |
| `TargetSelectionListJobs` | `targetSelectionListJobsSchema` | `src/models/target-selection-list-jobs.ts` |
| `ListJobsResponse` | `listJobsResponseSchema` | `src/models/list-jobs-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### startNextPendingJobExecution

- **Server**: `secondaryAwsIoTJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startNextPendingJobExecution(request: Jobs.StartNextPendingJobExecutionRequest, options?: RequestOptions): ApiPromise<StartNextPendingJobExecutionResponse, Jobs.StartNextPendingJobExecutionError>`
- **Wire**: `PUT /things/{thingName}/jobs/$next`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartNextPendingJobExecutionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Jobs.StartNextPendingJobExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"certificateValidationException"` [400] `CertificateValidationException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"dataJobsIotThrottlingException"` [429] `DataJobsIotThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.StartNextPendingJobExecutionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `body` | `body` | `ThingsJobsNextRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingsJobsNextRequest` | `thingsJobsNextRequestSchema` | `src/models/things-jobs-next-request.ts` |
| `StartNextPendingJobExecutionResponse` | `startNextPendingJobExecutionResponseSchema` | `src/models/start-next-pending-job-execution-response.ts` |
| `CertificateValidationException` | `certificateValidationExceptionSchema` | `src/models/certificate-validation-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `DataJobsIotThrottlingException` | `dataJobsIotThrottlingExceptionSchema` | `src/models/data-jobs-iot-throttling-exception.ts` |

### updateJob

- **Signature**: `updateJob(request: Jobs.UpdateJobRequest, options?: RequestOptions): ApiPromise<string, Jobs.UpdateJobError>`
- **Wire**: `PATCH /jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Jobs.UpdateJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.UpdateJobRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `namespaceId` | `query` | `string` | no |
| `body` | `body` | `JobsRequestUpdateJob` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobsRequestUpdateJob` | `jobsRequestUpdateJobSchema` | `src/models/jobs-request-update-job.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### updateJobExecution

- **Server**: `secondaryAwsIoTJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateJobExecution(request: Jobs.UpdateJobExecutionRequest, options?: RequestOptions): ApiPromise<UpdateJobExecutionResponse, Jobs.UpdateJobExecutionError>`
- **Wire**: `POST /things/{thingName}/jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateJobExecutionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Jobs.UpdateJobExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"certificateValidationException"` [400] `CertificateValidationException` · `"dataJobsIotInvalidStateTransitionException"` [409] `DataJobsIotInvalidStateTransitionException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"dataJobsIotThrottlingException"` [429] `DataJobsIotThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.UpdateJobExecutionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `thingName` | `path` | `string` | yes |
| `body` | `body` | `ThingsJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingsJobsRequest` | `thingsJobsRequestSchema` | `src/models/things-jobs-request.ts` |
| `UpdateJobExecutionResponse` | `updateJobExecutionResponseSchema` | `src/models/update-job-execution-response.ts` |
| `CertificateValidationException` | `certificateValidationExceptionSchema` | `src/models/certificate-validation-exception.ts` |
| `DataJobsIotInvalidStateTransitionException` | `dataJobsIotInvalidStateTransitionExceptionSchema` | `src/models/data-jobs-iot-invalid-state-transition-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `DataJobsIotThrottlingException` | `dataJobsIotThrottlingExceptionSchema` | `src/models/data-jobs-iot-throttling-exception.ts` |

