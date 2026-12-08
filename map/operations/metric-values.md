<!-- Generated file — do not edit; regenerated with the SDK. -->

# MetricValues — operations

Accessor: `client.metricValues` · Source: `src/resources/metric-values.ts` · 1 operation · Request and error types: namespace `MetricValues`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listMetricValues

- **Signature**: `listMetricValues(request: MetricValues.ListMetricValuesRequest, options?: RequestOptions): ApiPromise<ListMetricValuesResponse, MetricValues.ListMetricValuesError>`
- **Wire**: `GET /metric-values`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMetricValuesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `MetricValues.ListMetricValuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetricValues.ListMetricValuesRequest` (8):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `query` | `string` | yes |
| `metricName` | `query` | `string` | yes |
| `startTime` | `query` | `Date` (date-time) | yes |
| `endTime` | `query` | `Date` (date-time) | yes |
| `dimensionName` | `query` | `string` | no |
| `dimensionValueOperator` | `query` | `DimensionValueOperator` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DimensionValueOperator` | `dimensionValueOperatorSchema` | `src/models/dimension-value-operator.ts` |
| `ListMetricValuesResponse` | `listMetricValuesResponseSchema` | `src/models/list-metric-values-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

