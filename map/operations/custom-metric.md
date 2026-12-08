<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomMetric — operations

Accessor: `client.customMetric` · Source: `src/resources/custom-metric.ts` · 5 operations · Request and error types: namespace `CustomMetric`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCustomMetric

- **Signature**: `createCustomMetric(request: CustomMetric.CreateCustomMetricRequest, options?: RequestOptions): ApiPromise<CreateCustomMetricResponse, CustomMetric.CreateCustomMetricError>`
- **Wire**: `POST /custom-metric/{metricName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCustomMetricResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CustomMetric.CreateCustomMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomMetric.CreateCustomMetricRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `metricName` | `path` | `string` | yes |
| `body` | `body` | `CustomMetricRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomMetricRequest` | `customMetricRequestSchema` | `src/models/custom-metric-request.ts` |
| `CreateCustomMetricResponse` | `createCustomMetricResponseSchema` | `src/models/create-custom-metric-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |

### deleteCustomMetric

- **Signature**: `deleteCustomMetric(request: CustomMetric.DeleteCustomMetricRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomMetric.DeleteCustomMetricError>`
- **Wire**: `DELETE /custom-metric/{metricName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CustomMetric.DeleteCustomMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomMetric.DeleteCustomMetricRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `metricName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### describeCustomMetric

- **Signature**: `describeCustomMetric(request: CustomMetric.DescribeCustomMetricRequest, options?: RequestOptions): ApiPromise<DescribeCustomMetricResponse, CustomMetric.DescribeCustomMetricError>`
- **Wire**: `GET /custom-metric/{metricName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeCustomMetricResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CustomMetric.DescribeCustomMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomMetric.DescribeCustomMetricRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `metricName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeCustomMetricResponse` | `describeCustomMetricResponseSchema` | `src/models/describe-custom-metric-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listCustomMetrics

- **Signature**: `listCustomMetrics(request?: CustomMetric.ListCustomMetricsRequest, options?: RequestOptions): ApiPromise<ListCustomMetricsResponse, CustomMetric.ListCustomMetricsError>`
- **Wire**: `GET /custom-metrics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCustomMetricsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CustomMetric.ListCustomMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomMetric.ListCustomMetricsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCustomMetricsResponse` | `listCustomMetricsResponseSchema` | `src/models/list-custom-metrics-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### updateCustomMetric

- **Signature**: `updateCustomMetric(request: CustomMetric.UpdateCustomMetricRequest, options?: RequestOptions): ApiPromise<UpdateCustomMetricResponse, CustomMetric.UpdateCustomMetricError>`
- **Wire**: `PATCH /custom-metric/{metricName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCustomMetricResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CustomMetric.UpdateCustomMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomMetric.UpdateCustomMetricRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `metricName` | `path` | `string` | yes |
| `body` | `body` | `CustomMetricRequestUpdateCustomMetric` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomMetricRequestUpdateCustomMetric` | `customMetricRequestUpdateCustomMetricSchema` | `src/models/custom-metric-request-update-custom-metric.ts` |
| `UpdateCustomMetricResponse` | `updateCustomMetricResponseSchema` | `src/models/update-custom-metric-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

