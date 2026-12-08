<!-- Generated file — do not edit; regenerated with the SDK. -->

# Destinations — operations

Accessor: `client.destinations` · Source: `src/resources/destinations.ts` · 8 operations · Request and error types: namespace `Destinations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTopicRuleDestination

- **Signature**: `createTopicRuleDestination(request?: Destinations.CreateTopicRuleDestinationRequest, options?: RequestOptions): ApiPromise<CreateTopicRuleDestinationResponse, Destinations.CreateTopicRuleDestinationError>`
- **Wire**: `POST /destinations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateTopicRuleDestinationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Destinations.CreateTopicRuleDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Destinations.CreateTopicRuleDestinationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DestinationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DestinationsRequest` | `destinationsRequestSchema` | `src/models/destinations-request.ts` |
| `CreateTopicRuleDestinationResponse` | `createTopicRuleDestinationResponseSchema` | `src/models/create-topic-rule-destination-response.ts` |
| `ConflictingResourceUpdateException` | `conflictingResourceUpdateExceptionSchema` | `src/models/conflicting-resource-update-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteDestination

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDestination(request: Destinations.DeleteDestinationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Destinations.DeleteDestinationError>`
- **Wire**: `DELETE /destinations/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Destinations.DeleteDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Destinations.DeleteDestinationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### deleteTopicRuleDestination

- **Signature**: `deleteTopicRuleDestination(request: Destinations.DeleteTopicRuleDestinationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Destinations.DeleteTopicRuleDestinationError>`
- **Wire**: `DELETE /destinations/{arn+}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Destinations.DeleteTopicRuleDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Destinations.DeleteTopicRuleDestinationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictingResourceUpdateException` | `conflictingResourceUpdateExceptionSchema` | `src/models/conflicting-resource-update-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getDestination

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDestination(request: Destinations.GetDestinationRequest, options?: RequestOptions): ApiPromise<GetDestinationResponse, Destinations.GetDestinationError>`
- **Wire**: `GET /destinations/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDestinationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Destinations.GetDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Destinations.GetDestinationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDestinationResponse` | `getDestinationResponseSchema` | `src/models/get-destination-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### getTopicRuleDestination

- **Signature**: `getTopicRuleDestination(request: Destinations.GetTopicRuleDestinationRequest, options?: RequestOptions): ApiPromise<GetTopicRuleDestinationResponse, Destinations.GetTopicRuleDestinationError>`
- **Wire**: `GET /destinations/{arn+}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTopicRuleDestinationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Destinations.GetTopicRuleDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Destinations.GetTopicRuleDestinationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTopicRuleDestinationResponse` | `getTopicRuleDestinationResponseSchema` | `src/models/get-topic-rule-destination-response.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listTopicRuleDestinations

- **Signature**: `listTopicRuleDestinations(request?: Destinations.ListTopicRuleDestinationsRequest, options?: RequestOptions): ApiPromise<ListTopicRuleDestinationsResponse, Destinations.ListTopicRuleDestinationsError>`
- **Wire**: `GET /destinations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTopicRuleDestinationsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Destinations.ListTopicRuleDestinationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Destinations.ListTopicRuleDestinationsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTopicRuleDestinationsResponse` | `listTopicRuleDestinationsResponseSchema` | `src/models/list-topic-rule-destinations-response.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateDestination

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDestination(request: Destinations.UpdateDestinationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Destinations.UpdateDestinationError>`
- **Wire**: `PATCH /destinations/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Destinations.UpdateDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Destinations.UpdateDestinationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `DestinationsRequestUpdateDestination` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DestinationsRequestUpdateDestination` | `destinationsRequestUpdateDestinationSchema` | `src/models/destinations-request-update-destination.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### updateTopicRuleDestination

- **Signature**: `updateTopicRuleDestination(request?: Destinations.UpdateTopicRuleDestinationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Destinations.UpdateTopicRuleDestinationError>`
- **Wire**: `PATCH /destinations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Destinations.UpdateTopicRuleDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Destinations.UpdateTopicRuleDestinationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DestinationsRequestUpdateTopicRuleDestination` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DestinationsRequestUpdateTopicRuleDestination` | `destinationsRequestUpdateTopicRuleDestinationSchema` | `src/models/destinations-request-update-topic-rule-destination.ts` |
| `ConflictingResourceUpdateException` | `conflictingResourceUpdateExceptionSchema` | `src/models/conflicting-resource-update-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

