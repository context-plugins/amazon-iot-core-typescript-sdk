<!-- Generated file — do not edit; regenerated with the SDK. -->

# Endpoint — operations

Accessor: `client.endpoint` · Source: `src/resources/endpoint.ts` · 1 operation · Request and error types: namespace `Endpoint`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeEndpoint

- **Signature**: `describeEndpoint(request?: Endpoint.DescribeEndpointRequest, options?: RequestOptions): ApiPromise<DescribeEndpointResponse, Endpoint.DescribeEndpointError>`
- **Wire**: `GET /endpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeEndpointResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Endpoint.DescribeEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoint.DescribeEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `endpointType` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeEndpointResponse` | `describeEndpointResponseSchema` | `src/models/describe-endpoint-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

