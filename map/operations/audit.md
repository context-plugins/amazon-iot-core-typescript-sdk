<!-- Generated file — do not edit; regenerated with the SDK. -->

# Audit — operations

Accessor: `client.audit` · Source: `src/resources/audit.ts` · 25 operations · Request and error types: namespace `Audit`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelAuditMitigationActionsTask

- **Signature**: `cancelAuditMitigationActionsTask(request: Audit.CancelAuditMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.CancelAuditMitigationActionsTaskError>`
- **Wire**: `PUT /audit/mitigationactions/tasks/{taskId}/cancel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.CancelAuditMitigationActionsTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.CancelAuditMitigationActionsTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### cancelAuditTask

- **Signature**: `cancelAuditTask(request: Audit.CancelAuditTaskRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.CancelAuditTaskError>`
- **Wire**: `PUT /audit/tasks/{taskId}/cancel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.CancelAuditTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.CancelAuditTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### createAuditSuppression

- **Signature**: `createAuditSuppression(request?: Audit.CreateAuditSuppressionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.CreateAuditSuppressionError>`
- **Wire**: `POST /audit/suppressions/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.CreateAuditSuppressionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.CreateAuditSuppressionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AuditSuppressionsCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditSuppressionsCreateRequest` | `auditSuppressionsCreateRequestSchema` | `src/models/audit-suppressions-create-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |

### createScheduledAudit

- **Signature**: `createScheduledAudit(request: Audit.CreateScheduledAuditRequest, options?: RequestOptions): ApiPromise<CreateScheduledAuditResponse, Audit.CreateScheduledAuditError>`
- **Wire**: `POST /audit/scheduledaudits/{scheduledAuditName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateScheduledAuditResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.CreateScheduledAuditError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.CreateScheduledAuditRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `scheduledAuditName` | `path` | `string` | yes |
| `body` | `body` | `AuditScheduledauditsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditScheduledauditsRequest` | `auditScheduledauditsRequestSchema` | `src/models/audit-scheduledaudits-request.ts` |
| `CreateScheduledAuditResponse` | `createScheduledAuditResponseSchema` | `src/models/create-scheduled-audit-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |

### deleteAccountAuditConfiguration

- **Signature**: `deleteAccountAuditConfiguration(request?: Audit.DeleteAccountAuditConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.DeleteAccountAuditConfigurationError>`
- **Wire**: `DELETE /audit/configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.DeleteAccountAuditConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DeleteAccountAuditConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `deleteScheduledAudits` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteAuditSuppression

- **Signature**: `deleteAuditSuppression(request?: Audit.DeleteAuditSuppressionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.DeleteAuditSuppressionError>`
- **Wire**: `POST /audit/suppressions/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.DeleteAuditSuppressionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DeleteAuditSuppressionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AuditSuppressionsDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditSuppressionsDeleteRequest` | `auditSuppressionsDeleteRequestSchema` | `src/models/audit-suppressions-delete-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### deleteScheduledAudit

- **Signature**: `deleteScheduledAudit(request: Audit.DeleteScheduledAuditRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.DeleteScheduledAuditError>`
- **Wire**: `DELETE /audit/scheduledaudits/{scheduledAuditName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.DeleteScheduledAuditError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DeleteScheduledAuditRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `scheduledAuditName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeAccountAuditConfiguration

- **Signature**: `describeAccountAuditConfiguration(options?: RequestOptions): ApiPromise<DescribeAccountAuditConfigurationResponse, Audit.DescribeAccountAuditConfigurationError>`
- **Wire**: `GET /audit/configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAccountAuditConfigurationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.DescribeAccountAuditConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAccountAuditConfigurationResponse` | `describeAccountAuditConfigurationResponseSchema` | `src/models/describe-account-audit-configuration-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeAuditFinding

- **Signature**: `describeAuditFinding(request: Audit.DescribeAuditFindingRequest, options?: RequestOptions): ApiPromise<DescribeAuditFindingResponse, Audit.DescribeAuditFindingError>`
- **Wire**: `GET /audit/findings/{findingId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAuditFindingResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.DescribeAuditFindingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DescribeAuditFindingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `findingId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAuditFindingResponse` | `describeAuditFindingResponseSchema` | `src/models/describe-audit-finding-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeAuditMitigationActionsTask

- **Signature**: `describeAuditMitigationActionsTask(request: Audit.DescribeAuditMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise<DescribeAuditMitigationActionsTaskResponse, Audit.DescribeAuditMitigationActionsTaskError>`
- **Wire**: `GET /audit/mitigationactions/tasks/{taskId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAuditMitigationActionsTaskResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.DescribeAuditMitigationActionsTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DescribeAuditMitigationActionsTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAuditMitigationActionsTaskResponse` | `describeAuditMitigationActionsTaskResponseSchema` | `src/models/describe-audit-mitigation-actions-task-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeAuditSuppression

- **Signature**: `describeAuditSuppression(request?: Audit.DescribeAuditSuppressionRequest, options?: RequestOptions): ApiPromise<DescribeAuditSuppressionResponse, Audit.DescribeAuditSuppressionError>`
- **Wire**: `POST /audit/suppressions/describe`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeAuditSuppressionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.DescribeAuditSuppressionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DescribeAuditSuppressionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AuditSuppressionsDescribeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditSuppressionsDescribeRequest` | `auditSuppressionsDescribeRequestSchema` | `src/models/audit-suppressions-describe-request.ts` |
| `DescribeAuditSuppressionResponse` | `describeAuditSuppressionResponseSchema` | `src/models/describe-audit-suppression-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeAuditTask

- **Signature**: `describeAuditTask(request: Audit.DescribeAuditTaskRequest, options?: RequestOptions): ApiPromise<DescribeAuditTaskResponse, Audit.DescribeAuditTaskError>`
- **Wire**: `GET /audit/tasks/{taskId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAuditTaskResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.DescribeAuditTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DescribeAuditTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAuditTaskResponse` | `describeAuditTaskResponseSchema` | `src/models/describe-audit-task-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeScheduledAudit

- **Signature**: `describeScheduledAudit(request: Audit.DescribeScheduledAuditRequest, options?: RequestOptions): ApiPromise<DescribeScheduledAuditResponse, Audit.DescribeScheduledAuditError>`
- **Wire**: `GET /audit/scheduledaudits/{scheduledAuditName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeScheduledAuditResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.DescribeScheduledAuditError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DescribeScheduledAuditRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `scheduledAuditName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeScheduledAuditResponse` | `describeScheduledAuditResponseSchema` | `src/models/describe-scheduled-audit-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listAuditFindings

- **Signature**: `listAuditFindings(request?: Audit.ListAuditFindingsRequest, options?: RequestOptions): ApiPromise<ListAuditFindingsResponse, Audit.ListAuditFindingsError>`
- **Wire**: `POST /audit/findings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAuditFindingsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.ListAuditFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.ListAuditFindingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AuditFindingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditFindingsRequest` | `auditFindingsRequestSchema` | `src/models/audit-findings-request.ts` |
| `ListAuditFindingsResponse` | `listAuditFindingsResponseSchema` | `src/models/list-audit-findings-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### listAuditMitigationActionsExecutions

- **Signature**: `listAuditMitigationActionsExecutions(request: Audit.ListAuditMitigationActionsExecutionsRequest, options?: RequestOptions): ApiPromise<ListAuditMitigationActionsExecutionsResponse, Audit.ListAuditMitigationActionsExecutionsError>`
- **Wire**: `GET /audit/mitigationactions/executions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAuditMitigationActionsExecutionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.ListAuditMitigationActionsExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.ListAuditMitigationActionsExecutionsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `query` | `string` | yes |
| `findingId` | `query` | `string` | yes |
| `actionStatus` | `query` | `ActionStatus` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionStatus` | `actionStatusSchema` | `src/models/action-status.ts` |
| `ListAuditMitigationActionsExecutionsResponse` | `listAuditMitigationActionsExecutionsResponseSchema` | `src/models/list-audit-mitigation-actions-executions-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### listAuditMitigationActionsTasks

- **Signature**: `listAuditMitigationActionsTasks(request: Audit.ListAuditMitigationActionsTasksRequest, options?: RequestOptions): ApiPromise<ListAuditMitigationActionsTasksResponse, Audit.ListAuditMitigationActionsTasksError>`
- **Wire**: `GET /audit/mitigationactions/tasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAuditMitigationActionsTasksResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.ListAuditMitigationActionsTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.ListAuditMitigationActionsTasksRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `startTime` | `query` | `Date` (date-time) | yes |
| `endTime` | `query` | `Date` (date-time) | yes |
| `auditTaskId` | `query` | `string` | no |
| `findingId` | `query` | `string` | no |
| `taskStatus` | `query` | `TaskStatusVariantCkopnp` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TaskStatusVariantCkopnp` | `taskStatusVariantCkopnpSchema` | `src/models/task-status-variant-ckopnp.ts` |
| `ListAuditMitigationActionsTasksResponse` | `listAuditMitigationActionsTasksResponseSchema` | `src/models/list-audit-mitigation-actions-tasks-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### listAuditSuppressions

- **Signature**: `listAuditSuppressions(request?: Audit.ListAuditSuppressionsRequest, options?: RequestOptions): ApiPromise<ListAuditSuppressionsResponse, Audit.ListAuditSuppressionsError>`
- **Wire**: `POST /audit/suppressions/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAuditSuppressionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.ListAuditSuppressionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.ListAuditSuppressionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AuditSuppressionsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditSuppressionsListRequest` | `auditSuppressionsListRequestSchema` | `src/models/audit-suppressions-list-request.ts` |
| `ListAuditSuppressionsResponse` | `listAuditSuppressionsResponseSchema` | `src/models/list-audit-suppressions-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### listAuditTasks

- **Signature**: `listAuditTasks(request: Audit.ListAuditTasksRequest, options?: RequestOptions): ApiPromise<ListAuditTasksResponse, Audit.ListAuditTasksError>`
- **Wire**: `GET /audit/tasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAuditTasksResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.ListAuditTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.ListAuditTasksRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `startTime` | `query` | `Date` (date-time) | yes |
| `endTime` | `query` | `Date` (date-time) | yes |
| `taskType` | `query` | `TaskTypeListAuditTasks` | no |
| `taskStatus` | `query` | `TaskStatusVariantCkopnp` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TaskTypeListAuditTasks` | `taskTypeListAuditTasksSchema` | `src/models/task-type-list-audit-tasks.ts` |
| `TaskStatusVariantCkopnp` | `taskStatusVariantCkopnpSchema` | `src/models/task-status-variant-ckopnp.ts` |
| `ListAuditTasksResponse` | `listAuditTasksResponseSchema` | `src/models/list-audit-tasks-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### listRelatedResourcesForAuditFinding

- **Signature**: `listRelatedResourcesForAuditFinding(request: Audit.ListRelatedResourcesForAuditFindingRequest, options?: RequestOptions): ApiPromise<ListRelatedResourcesForAuditFindingResponse, Audit.ListRelatedResourcesForAuditFindingError>`
- **Wire**: `GET /audit/relatedResources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRelatedResourcesForAuditFindingResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.ListRelatedResourcesForAuditFindingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.ListRelatedResourcesForAuditFindingRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `findingId` | `query` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRelatedResourcesForAuditFindingResponse` | `listRelatedResourcesForAuditFindingResponseSchema` | `src/models/list-related-resources-for-audit-finding-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listScheduledAudits

- **Signature**: `listScheduledAudits(request?: Audit.ListScheduledAuditsRequest, options?: RequestOptions): ApiPromise<ListScheduledAuditsResponse, Audit.ListScheduledAuditsError>`
- **Wire**: `GET /audit/scheduledaudits`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListScheduledAuditsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.ListScheduledAuditsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.ListScheduledAuditsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListScheduledAuditsResponse` | `listScheduledAuditsResponseSchema` | `src/models/list-scheduled-audits-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### startAuditMitigationActionsTask

- **Signature**: `startAuditMitigationActionsTask(request: Audit.StartAuditMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise<StartAuditMitigationActionsTaskResponse, Audit.StartAuditMitigationActionsTaskError>`
- **Wire**: `POST /audit/mitigationactions/tasks/{taskId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartAuditMitigationActionsTaskResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.StartAuditMitigationActionsTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.StartAuditMitigationActionsTaskRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |
| `body` | `body` | `AuditMitigationactionsTasksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditMitigationactionsTasksRequest` | `auditMitigationactionsTasksRequestSchema` | `src/models/audit-mitigationactions-tasks-request.ts` |
| `StartAuditMitigationActionsTaskResponse` | `startAuditMitigationActionsTaskResponseSchema` | `src/models/start-audit-mitigation-actions-task-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |

### startOnDemandAuditTask

- **Signature**: `startOnDemandAuditTask(request?: Audit.StartOnDemandAuditTaskRequest, options?: RequestOptions): ApiPromise<StartOnDemandAuditTaskResponse, Audit.StartOnDemandAuditTaskError>`
- **Wire**: `POST /audit/tasks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartOnDemandAuditTaskResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.StartOnDemandAuditTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.StartOnDemandAuditTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AuditTasksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditTasksRequest` | `auditTasksRequestSchema` | `src/models/audit-tasks-request.ts` |
| `StartOnDemandAuditTaskResponse` | `startOnDemandAuditTaskResponseSchema` | `src/models/start-on-demand-audit-task-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |

### updateAccountAuditConfiguration

- **Signature**: `updateAccountAuditConfiguration(request?: Audit.UpdateAccountAuditConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.UpdateAccountAuditConfigurationError>`
- **Wire**: `PATCH /audit/configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.UpdateAccountAuditConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.UpdateAccountAuditConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AuditConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditConfigurationRequest` | `auditConfigurationRequestSchema` | `src/models/audit-configuration-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### updateAuditSuppression

- **Signature**: `updateAuditSuppression(request?: Audit.UpdateAuditSuppressionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.UpdateAuditSuppressionError>`
- **Wire**: `PATCH /audit/suppressions/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.UpdateAuditSuppressionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.UpdateAuditSuppressionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AuditSuppression` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditSuppression` | `auditSuppressionSchema` | `src/models/audit-suppression.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateScheduledAudit

- **Signature**: `updateScheduledAudit(request: Audit.UpdateScheduledAuditRequest, options?: RequestOptions): ApiPromise<UpdateScheduledAuditResponse, Audit.UpdateScheduledAuditError>`
- **Wire**: `PATCH /audit/scheduledaudits/{scheduledAuditName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateScheduledAuditResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Audit.UpdateScheduledAuditError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.UpdateScheduledAuditRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `scheduledAuditName` | `path` | `string` | yes |
| `body` | `body` | `AuditScheduledauditsRequestUpdateScheduledAudit` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditScheduledauditsRequestUpdateScheduledAudit` | `auditScheduledauditsRequestUpdateScheduledAuditSchema` | `src/models/audit-scheduledaudits-request-update-scheduled-audit.ts` |
| `UpdateScheduledAuditResponse` | `updateScheduledAuditResponseSchema` | `src/models/update-scheduled-audit-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

