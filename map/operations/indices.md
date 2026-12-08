<!-- Generated file — do not edit; regenerated with the SDK. -->

# Indices — operations

Accessor: `client.indices` · Source: `src/resources/indices.ts` · 7 operations · Request and error types: namespace `Indices`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeIndex

- **Signature**: `describeIndex(request: Indices.DescribeIndexRequest, options?: RequestOptions): ApiPromise<DescribeIndexResponse, Indices.DescribeIndexError>`
- **Wire**: `GET /indices/{indexName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeIndexResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Indices.DescribeIndexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indices.DescribeIndexRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `indexName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeIndexResponse` | `describeIndexResponseSchema` | `src/models/describe-index-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getBucketsAggregation

- **Signature**: `getBucketsAggregation(request?: Indices.GetBucketsAggregationRequest, options?: RequestOptions): ApiPromise<GetBucketsAggregationResponse, Indices.GetBucketsAggregationError>`
- **Wire**: `POST /indices/buckets`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetBucketsAggregationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Indices.GetBucketsAggregationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"indexNotReadyException"` [400] `IndexNotReadyException` · `"internalFailureException"` [500] `InternalFailureException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indices.GetBucketsAggregationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IndicesBucketsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IndicesBucketsRequest` | `indicesBucketsRequestSchema` | `src/models/indices-buckets-request.ts` |
| `GetBucketsAggregationResponse` | `getBucketsAggregationResponseSchema` | `src/models/get-buckets-aggregation-response.ts` |
| `IndexNotReadyException` | `indexNotReadyExceptionSchema` | `src/models/index-not-ready-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getCardinality

- **Signature**: `getCardinality(request?: Indices.GetCardinalityRequest, options?: RequestOptions): ApiPromise<GetCardinalityResponse, Indices.GetCardinalityError>`
- **Wire**: `POST /indices/cardinality`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCardinalityResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Indices.GetCardinalityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"indexNotReadyException"` [400] `IndexNotReadyException` · `"internalFailureException"` [500] `InternalFailureException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indices.GetCardinalityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IndicesCardinalityRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IndicesCardinalityRequest` | `indicesCardinalityRequestSchema` | `src/models/indices-cardinality-request.ts` |
| `GetCardinalityResponse` | `getCardinalityResponseSchema` | `src/models/get-cardinality-response.ts` |
| `IndexNotReadyException` | `indexNotReadyExceptionSchema` | `src/models/index-not-ready-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getPercentiles

- **Signature**: `getPercentiles(request?: Indices.GetPercentilesRequest, options?: RequestOptions): ApiPromise<GetPercentilesResponse, Indices.GetPercentilesError>`
- **Wire**: `POST /indices/percentiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetPercentilesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Indices.GetPercentilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"indexNotReadyException"` [400] `IndexNotReadyException` · `"internalFailureException"` [500] `InternalFailureException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indices.GetPercentilesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IndicesPercentilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IndicesPercentilesRequest` | `indicesPercentilesRequestSchema` | `src/models/indices-percentiles-request.ts` |
| `GetPercentilesResponse` | `getPercentilesResponseSchema` | `src/models/get-percentiles-response.ts` |
| `IndexNotReadyException` | `indexNotReadyExceptionSchema` | `src/models/index-not-ready-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getStatistics

- **Signature**: `getStatistics(request?: Indices.GetStatisticsRequest, options?: RequestOptions): ApiPromise<GetStatisticsResponse, Indices.GetStatisticsError>`
- **Wire**: `POST /indices/statistics`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetStatisticsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Indices.GetStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"indexNotReadyException"` [400] `IndexNotReadyException` · `"internalFailureException"` [500] `InternalFailureException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indices.GetStatisticsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IndicesStatisticsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IndicesStatisticsRequest` | `indicesStatisticsRequestSchema` | `src/models/indices-statistics-request.ts` |
| `GetStatisticsResponse` | `getStatisticsResponseSchema` | `src/models/get-statistics-response.ts` |
| `IndexNotReadyException` | `indexNotReadyExceptionSchema` | `src/models/index-not-ready-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listIndices

- **Signature**: `listIndices(request?: Indices.ListIndicesRequest, options?: RequestOptions): ApiPromise<ListIndicesResponse, Indices.ListIndicesError>`
- **Wire**: `GET /indices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIndicesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Indices.ListIndicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indices.ListIndicesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIndicesResponse` | `listIndicesResponseSchema` | `src/models/list-indices-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### searchIndex

- **Signature**: `searchIndex(request?: Indices.SearchIndexRequest, options?: RequestOptions): ApiPromise<SearchIndexResponse, Indices.SearchIndexError>`
- **Wire**: `POST /indices/search`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchIndexResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Indices.SearchIndexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"indexNotReadyException"` [400] `IndexNotReadyException` · `"internalFailureException"` [500] `InternalFailureException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indices.SearchIndexRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IndicesSearchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IndicesSearchRequest` | `indicesSearchRequestSchema` | `src/models/indices-search-request.ts` |
| `SearchIndexResponse` | `searchIndexResponseSchema` | `src/models/search-index-response.ts` |
| `IndexNotReadyException` | `indexNotReadyExceptionSchema` | `src/models/index-not-ready-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

