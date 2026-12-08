<!-- Generated file — do not edit; regenerated with the SDK. -->

# FleetMetrics — operations

Accessor: `client.fleetMetrics` · Source: `src/resources/fleet-metrics.ts` · 1 operation · Request and error types: namespace `FleetMetrics`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listFleetMetrics2

- **Signature**: `listFleetMetrics2(request?: FleetMetrics.ListFleetMetrics2Request, options?: RequestOptions): ApiPromise<ListFleetMetricsResponse, FleetMetrics.ListFleetMetrics2Error>`
- **Wire**: `GET /fleet-metrics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFleetMetricsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `FleetMetrics.ListFleetMetrics2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FleetMetrics.ListFleetMetrics2Request` (2):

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

