<!-- Generated file — do not edit; regenerated with the SDK. -->

# JobTemplates — operations

Accessor: `client.jobTemplates` · Source: `src/resources/job-templates.ts` · 4 operations · Request and error types: namespace `JobTemplates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createJobTemplate

- **Signature**: `createJobTemplate(request: JobTemplates.CreateJobTemplateRequest, options?: RequestOptions): ApiPromise<CreateJobTemplateResponse, JobTemplates.CreateJobTemplateError>`
- **Wire**: `PUT /job-templates/{jobTemplateId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateJobTemplateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `JobTemplates.CreateJobTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `JobTemplates.CreateJobTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobTemplateId` | `path` | `string` | yes |
| `body` | `body` | `JobTemplatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobTemplatesRequest` | `jobTemplatesRequestSchema` | `src/models/job-templates-request.ts` |
| `CreateJobTemplateResponse` | `createJobTemplateResponseSchema` | `src/models/create-job-template-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteJobTemplate

- **Signature**: `deleteJobTemplate(request: JobTemplates.DeleteJobTemplateRequest, options?: RequestOptions): ApiPromise<string, JobTemplates.DeleteJobTemplateError>`
- **Wire**: `DELETE /job-templates/{jobTemplateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `JobTemplates.DeleteJobTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `JobTemplates.DeleteJobTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobTemplateId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeJobTemplate

- **Signature**: `describeJobTemplate(request: JobTemplates.DescribeJobTemplateRequest, options?: RequestOptions): ApiPromise<DescribeJobTemplateResponse, JobTemplates.DescribeJobTemplateError>`
- **Wire**: `GET /job-templates/{jobTemplateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeJobTemplateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `JobTemplates.DescribeJobTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `JobTemplates.DescribeJobTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobTemplateId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeJobTemplateResponse` | `describeJobTemplateResponseSchema` | `src/models/describe-job-template-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listJobTemplates

- **Signature**: `listJobTemplates(request?: JobTemplates.ListJobTemplatesRequest, options?: RequestOptions): ApiPromise<ListJobTemplatesResponse, JobTemplates.ListJobTemplatesError>`
- **Wire**: `GET /job-templates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobTemplatesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `JobTemplates.ListJobTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `JobTemplates.ListJobTemplatesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListJobTemplatesResponse` | `listJobTemplatesResponseSchema` | `src/models/list-job-templates-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

