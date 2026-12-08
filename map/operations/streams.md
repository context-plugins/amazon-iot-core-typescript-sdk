<!-- Generated file — do not edit; regenerated with the SDK. -->

# Streams — operations

Accessor: `client.streams` · Source: `src/resources/streams.ts` · 5 operations · Request and error types: namespace `Streams`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createStream

- **Signature**: `createStream(request: Streams.CreateStreamRequest, options?: RequestOptions): ApiPromise<CreateStreamResponse, Streams.CreateStreamError>`
- **Wire**: `POST /streams/{streamId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateStreamResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Streams.CreateStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Streams.CreateStreamRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `streamId` | `path` | `string` | yes |
| `body` | `body` | `StreamsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StreamsRequest` | `streamsRequestSchema` | `src/models/streams-request.ts` |
| `CreateStreamResponse` | `createStreamResponseSchema` | `src/models/create-stream-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteStream

- **Signature**: `deleteStream(request: Streams.DeleteStreamRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Streams.DeleteStreamError>`
- **Wire**: `DELETE /streams/{streamId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Streams.DeleteStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"deleteConflictException"` [409] `DeleteConflictException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Streams.DeleteStreamRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `streamId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteConflictException` | `deleteConflictExceptionSchema` | `src/models/delete-conflict-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### describeStream

- **Signature**: `describeStream(request: Streams.DescribeStreamRequest, options?: RequestOptions): ApiPromise<DescribeStreamResponse, Streams.DescribeStreamError>`
- **Wire**: `GET /streams/{streamId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeStreamResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Streams.DescribeStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Streams.DescribeStreamRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `streamId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeStreamResponse` | `describeStreamResponseSchema` | `src/models/describe-stream-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listStreams

- **Signature**: `listStreams(request?: Streams.ListStreamsRequest, options?: RequestOptions): ApiPromise<ListStreamsResponse, Streams.ListStreamsError>`
- **Wire**: `GET /streams`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListStreamsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Streams.ListStreamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Streams.ListStreamsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `isAscendingOrder` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListStreamsResponse` | `listStreamsResponseSchema` | `src/models/list-streams-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateStream

- **Signature**: `updateStream(request: Streams.UpdateStreamRequest, options?: RequestOptions): ApiPromise<UpdateStreamResponse, Streams.UpdateStreamError>`
- **Wire**: `PUT /streams/{streamId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateStreamResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Streams.UpdateStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Streams.UpdateStreamRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `streamId` | `path` | `string` | yes |
| `body` | `body` | `StreamsRequestUpdateStream` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StreamsRequestUpdateStream` | `streamsRequestUpdateStreamSchema` | `src/models/streams-request-update-stream.ts` |
| `UpdateStreamResponse` | `updateStreamResponseSchema` | `src/models/update-stream-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

