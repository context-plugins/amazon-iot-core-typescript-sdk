<!-- Generated file — do not edit; regenerated with the SDK. -->

# FleetMetric — operations

Accessor: `client.fleetMetric` · Source: `src/resources/fleet-metric.ts` · 5 operations · Request and error types: namespace `FleetMetric`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createFleetMetric

- **Signature**: `createFleetMetric(request: FleetMetric.CreateFleetMetricRequest, options?: RequestOptions): ApiPromise<CreateFleetMetricResponse, FleetMetric.CreateFleetMetricError>`
- **Wire**: `PUT /fleet-metric/{metricName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFleetMetricResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `FleetMetric.CreateFleetMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"indexNotReadyException"` [400] `IndexNotReadyException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FleetMetric.CreateFleetMetricRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `metricName` | `path` | `string` | yes |
| `body` | `body` | `FleetMetricRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FleetMetricRequest` | `fleetMetricRequestSchema` | `src/models/fleet-metric-request.ts` |
| `CreateFleetMetricResponse` | `createFleetMetricResponseSchema` | `src/models/create-fleet-metric-response.ts` |
| `IndexNotReadyException` | `indexNotReadyExceptionSchema` | `src/models/index-not-ready-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteFleetMetric

- **Signature**: `deleteFleetMetric(request: FleetMetric.DeleteFleetMetricRequest, options?: RequestOptions): ApiPromise<string, FleetMetric.DeleteFleetMetricError>`
- **Wire**: `DELETE /fleet-metric/{metricName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `FleetMetric.DeleteFleetMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"versionConflictException"` [409] `VersionConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FleetMetric.DeleteFleetMetricRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `metricName` | `path` | `string` | yes |
| `expectedVersion` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `VersionConflictException` | `versionConflictExceptionSchema` | `src/models/version-conflict-exception.ts` |

### describeFleetMetric

- **Signature**: `describeFleetMetric(request: FleetMetric.DescribeFleetMetricRequest, options?: RequestOptions): ApiPromise<DescribeFleetMetricResponse, FleetMetric.DescribeFleetMetricError>`
- **Wire**: `GET /fleet-metric/{metricName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeFleetMetricResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `FleetMetric.DescribeFleetMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FleetMetric.DescribeFleetMetricRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `metricName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeFleetMetricResponse` | `describeFleetMetricResponseSchema` | `src/models/describe-fleet-metric-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listFleetMetrics

- **Signature**: `listFleetMetrics(request?: FleetMetric.ListFleetMetricsRequest, options?: RequestOptions): ApiPromise<ListFleetMetricsResponse, FleetMetric.ListFleetMetricsError>`
- **Wire**: `GET /fleet-metrics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFleetMetricsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `FleetMetric.ListFleetMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FleetMetric.ListFleetMetricsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFleetMetricsResponse` | `listFleetMetricsResponseSchema` | `src/models/list-fleet-metrics-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateFleetMetric

- **Signature**: `updateFleetMetric(request: FleetMetric.UpdateFleetMetricRequest, options?: RequestOptions): ApiPromise<string, FleetMetric.UpdateFleetMetricError>`
- **Wire**: `PATCH /fleet-metric/{metricName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `FleetMetric.UpdateFleetMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"indexNotReadyException"` [400] `IndexNotReadyException` · `"internalFailureException"` [500] `InternalFailureException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"versionConflictException"` [409] `VersionConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FleetMetric.UpdateFleetMetricRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `metricName` | `path` | `string` | yes |
| `body` | `body` | `FleetMetricRequestUpdateFleetMetric` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FleetMetricRequestUpdateFleetMetric` | `fleetMetricRequestUpdateFleetMetricSchema` | `src/models/fleet-metric-request-update-fleet-metric.ts` |
| `IndexNotReadyException` | `indexNotReadyExceptionSchema` | `src/models/index-not-ready-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `VersionConflictException` | `versionConflictExceptionSchema` | `src/models/version-conflict-exception.ts` |

