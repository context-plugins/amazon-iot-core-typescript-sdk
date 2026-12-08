<!-- Generated file — do not edit; regenerated with the SDK. -->

# Things — operations

Accessor: `client.things` · Source: `src/resources/things.ts` · 21 operations · Request and error types: namespace `Things`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateWirelessDeviceWithThing

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateWirelessDeviceWithThing(request: Things.AssociateWirelessDeviceWithThingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Things.AssociateWirelessDeviceWithThingError>`
- **Wire**: `PUT /wireless-devices/{Id}/thing`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.AssociateWirelessDeviceWithThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.AssociateWirelessDeviceWithThingRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `body` | `body` | — | `WirelessDevicesThingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WirelessDevicesThingRequest` | `wirelessDevicesThingRequestSchema` | `src/models/wireless-devices-thing-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### associateWirelessGatewayWithThing

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateWirelessGatewayWithThing(request: Things.AssociateWirelessGatewayWithThingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Things.AssociateWirelessGatewayWithThingError>`
- **Wire**: `PUT /wireless-gateways/{Id}/thing`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.AssociateWirelessGatewayWithThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.AssociateWirelessGatewayWithThingRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `body` | `body` | — | `WirelessGatewaysThingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WirelessGatewaysThingRequest` | `wirelessGatewaysThingRequestSchema` | `src/models/wireless-gateways-thing-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### attachThingPrincipal2

- **Signature**: `attachThingPrincipal2(request: Things.AttachThingPrincipal2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Things.AttachThingPrincipal2Error>`
- **Wire**: `PUT /things/{thingName}/principals`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.AttachThingPrincipal2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.AttachThingPrincipal2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | — | `string` | yes |
| `thingPrincipalType` | `query` | — | `ThingPrincipalTypeListThingPrincipalsV2` | no |
| `xAmznPrincipal` | `header` | `x-amzn-principal` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingPrincipalTypeListThingPrincipalsV2` | `thingPrincipalTypeListThingPrincipalsV2Schema` | `src/models/thing-principal-type-list-thing-principals-v2.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### cancelJobExecution

- **Signature**: `cancelJobExecution(request: Things.CancelJobExecutionRequest, options?: RequestOptions): ApiPromise<string, Things.CancelJobExecutionError>`
- **Wire**: `PUT /things/{thingName}/jobs/{jobId}/cancel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.CancelJobExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"invalidStateTransitionException"` [409] `InvalidStateTransitionException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.CancelJobExecutionRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `thingName` | `path` | `string` | yes |
| `force` | `query` | `boolean` | no |
| `body` | `body` | `ThingsJobsCancelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingsJobsCancelRequest` | `thingsJobsCancelRequestSchema` | `src/models/things-jobs-cancel-request.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `InvalidStateTransitionException` | `invalidStateTransitionExceptionSchema` | `src/models/invalid-state-transition-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### createThing

- **Signature**: `createThing(request: Things.CreateThingRequest, options?: RequestOptions): ApiPromise<CreateThingResponse, Things.CreateThingError>`
- **Wire**: `POST /things/{thingName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateThingResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.CreateThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.CreateThingRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `body` | `body` | `ThingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingsRequest` | `thingsRequestSchema` | `src/models/things-request.ts` |
| `CreateThingResponse` | `createThingResponseSchema` | `src/models/create-thing-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteJobExecution

- **Signature**: `deleteJobExecution(request: Things.DeleteJobExecutionRequest, options?: RequestOptions): ApiPromise<string, Things.DeleteJobExecutionError>`
- **Wire**: `DELETE /things/{thingName}/jobs/{jobId}/executionNumber/{executionNumber}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.DeleteJobExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"invalidStateTransitionException"` [409] `InvalidStateTransitionException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.DeleteJobExecutionRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `thingName` | `path` | `string` | yes |
| `executionNumber` | `path` | `number` | yes |
| `force` | `query` | `boolean` | no |
| `namespaceId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `InvalidStateTransitionException` | `invalidStateTransitionExceptionSchema` | `src/models/invalid-state-transition-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### deleteThing

- **Signature**: `deleteThing(request: Things.DeleteThingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Things.DeleteThingError>`
- **Wire**: `DELETE /things/{thingName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.DeleteThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"versionConflictException"` [409] `VersionConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.DeleteThingRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `expectedVersion` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `VersionConflictException` | `versionConflictExceptionSchema` | `src/models/version-conflict-exception.ts` |

### describeJobExecution2

- **Signature**: `describeJobExecution2(request: Things.DescribeJobExecution2Request, options?: RequestOptions): ApiPromise<DescribeJobExecutionResponse, Things.DescribeJobExecution2Error>`
- **Wire**: `GET /things/{thingName}/jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeJobExecutionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.DescribeJobExecution2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.DescribeJobExecution2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `thingName` | `path` | `string` | yes |
| `executionNumber` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeJobExecutionResponse` | `describeJobExecutionResponseSchema` | `src/models/describe-job-execution-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### describeThing

- **Signature**: `describeThing(request: Things.DescribeThingRequest, options?: RequestOptions): ApiPromise<DescribeThingResponse, Things.DescribeThingError>`
- **Wire**: `GET /things/{thingName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeThingResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.DescribeThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.DescribeThingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeThingResponse` | `describeThingResponseSchema` | `src/models/describe-thing-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### detachThingPrincipal2

- **Signature**: `detachThingPrincipal2(request: Things.DetachThingPrincipal2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Things.DetachThingPrincipal2Error>`
- **Wire**: `DELETE /things/{thingName}/principals`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.DetachThingPrincipal2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.DetachThingPrincipal2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | — | `string` | yes |
| `xAmznPrincipal` | `header` | `x-amzn-principal` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### disassociateWirelessDeviceFromThing

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateWirelessDeviceFromThing(request: Things.DisassociateWirelessDeviceFromThingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Things.DisassociateWirelessDeviceFromThingError>`
- **Wire**: `DELETE /wireless-devices/{Id}/thing`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.DisassociateWirelessDeviceFromThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.DisassociateWirelessDeviceFromThingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### disassociateWirelessGatewayFromThing

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateWirelessGatewayFromThing(request: Things.DisassociateWirelessGatewayFromThingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Things.DisassociateWirelessGatewayFromThingError>`
- **Wire**: `DELETE /wireless-gateways/{Id}/thing`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.DisassociateWirelessGatewayFromThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.DisassociateWirelessGatewayFromThingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### listJobExecutionsForJob2

- **Signature**: `listJobExecutionsForJob2(request: Things.ListJobExecutionsForJob2Request, options?: RequestOptions): ApiPromise<ListJobExecutionsForJobResponse, Things.ListJobExecutionsForJob2Error>`
- **Wire**: `GET /jobs/{jobId}/things`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobExecutionsForJobResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.ListJobExecutionsForJob2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.ListJobExecutionsForJob2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `status` | `query` | `StatusVariantKeydvk` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusVariantKeydvk` | `statusVariantKeydvkSchema` | `src/models/status-variant-keydvk.ts` |
| `ListJobExecutionsForJobResponse` | `listJobExecutionsForJobResponseSchema` | `src/models/list-job-executions-for-job-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### listJobExecutionsForThing2

- **Signature**: `listJobExecutionsForThing2(request: Things.ListJobExecutionsForThing2Request, options?: RequestOptions): ApiPromise<ListJobExecutionsForThingResponse, Things.ListJobExecutionsForThing2Error>`
- **Wire**: `GET /things/{thingName}/jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobExecutionsForThingResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.ListJobExecutionsForThing2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.ListJobExecutionsForThing2Request` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `status` | `query` | `StatusVariantKeydvk` | no |
| `namespaceId` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `jobId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusVariantKeydvk` | `statusVariantKeydvkSchema` | `src/models/status-variant-keydvk.ts` |
| `ListJobExecutionsForThingResponse` | `listJobExecutionsForThingResponseSchema` | `src/models/list-job-executions-for-thing-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### listThingGroupsForThing2

- **Signature**: `listThingGroupsForThing2(request: Things.ListThingGroupsForThing2Request, options?: RequestOptions): ApiPromise<ListThingGroupsForThingResponse, Things.ListThingGroupsForThing2Error>`
- **Wire**: `GET /things/{thingName}/thing-groups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingGroupsForThingResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.ListThingGroupsForThing2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.ListThingGroupsForThing2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThingGroupsForThingResponse` | `listThingGroupsForThingResponseSchema` | `src/models/list-thing-groups-for-thing-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listThingPrincipals2

- **Signature**: `listThingPrincipals2(request: Things.ListThingPrincipals2Request, options?: RequestOptions): ApiPromise<ListThingPrincipalsResponse, Things.ListThingPrincipals2Error>`
- **Wire**: `GET /things/{thingName}/principals`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingPrincipalsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.ListThingPrincipals2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.ListThingPrincipals2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThingPrincipalsResponse` | `listThingPrincipalsResponseSchema` | `src/models/list-thing-principals-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listThings

- **Signature**: `listThings(request?: Things.ListThingsRequest, options?: RequestOptions): ApiPromise<ListThingsResponse, Things.ListThingsError>`
- **Wire**: `GET /things`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.ListThingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.ListThingsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `attributeName` | `query` | `string` | no |
| `attributeValue` | `query` | `string` | no |
| `thingTypeName` | `query` | `string` | no |
| `usePrefixAttributeValue` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThingsResponse` | `listThingsResponseSchema` | `src/models/list-things-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listThingsInBillingGroup2

- **Signature**: `listThingsInBillingGroup2(request: Things.ListThingsInBillingGroup2Request, options?: RequestOptions): ApiPromise<ListThingsInBillingGroupResponse, Things.ListThingsInBillingGroup2Error>`
- **Wire**: `GET /billing-groups/{billingGroupName}/things`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingsInBillingGroupResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.ListThingsInBillingGroup2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.ListThingsInBillingGroup2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `billingGroupName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThingsInBillingGroupResponse` | `listThingsInBillingGroupResponseSchema` | `src/models/list-things-in-billing-group-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listThingsInThingGroup2

- **Signature**: `listThingsInThingGroup2(request: Things.ListThingsInThingGroup2Request, options?: RequestOptions): ApiPromise<ListThingsInThingGroupResponse, Things.ListThingsInThingGroup2Error>`
- **Wire**: `GET /thing-groups/{thingGroupName}/things`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingsInThingGroupResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.ListThingsInThingGroup2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.ListThingsInThingGroup2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingGroupName` | `path` | `string` | yes |
| `recursive` | `query` | `boolean` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThingsInThingGroupResponse` | `listThingsInThingGroupResponseSchema` | `src/models/list-things-in-thing-group-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### registerThing

- **Signature**: `registerThing(request?: Things.RegisterThingRequest, options?: RequestOptions): ApiPromise<RegisterThingResponse, Things.RegisterThingError>`
- **Wire**: `POST /things`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterThingResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.RegisterThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.RegisterThingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ThingsRequestRegisterThing` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingsRequestRegisterThing` | `thingsRequestRegisterThingSchema` | `src/models/things-request-register-thing.ts` |
| `RegisterThingResponse` | `registerThingResponseSchema` | `src/models/register-thing-response.ts` |
| `ConflictingResourceUpdateException` | `conflictingResourceUpdateExceptionSchema` | `src/models/conflicting-resource-update-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateThing

- **Signature**: `updateThing(request: Things.UpdateThingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Things.UpdateThingError>`
- **Wire**: `PATCH /things/{thingName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Things.UpdateThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"versionConflictException"` [409] `VersionConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.UpdateThingRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `body` | `body` | `ThingsRequestUpdateThing` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingsRequestUpdateThing` | `thingsRequestUpdateThingSchema` | `src/models/things-request-update-thing.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `VersionConflictException` | `versionConflictExceptionSchema` | `src/models/version-conflict-exception.ts` |

