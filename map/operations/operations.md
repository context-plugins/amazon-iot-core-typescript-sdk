<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 52 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateMulticastGroupWithFuotaTask2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateMulticastGroupWithFuotaTask2(request: Operations.AssociateMulticastGroupWithFuotaTask2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.AssociateMulticastGroupWithFuotaTask2Error>`
- **Wire**: `PUT /fuota-tasks/{Id}/multicast-group`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.AssociateMulticastGroupWithFuotaTask2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateMulticastGroupWithFuotaTask2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `body` | `body` | — | `FuotaTasksMulticastGroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FuotaTasksMulticastGroupRequest` | `fuotaTasksMulticastGroupRequestSchema` | `src/models/fuota-tasks-multicast-group-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### associateSbomWithPackageVersion

- **Signature**: `associateSbomWithPackageVersion(request: Operations.AssociateSbomWithPackageVersionRequest, options?: RequestOptions): ApiPromise<AssociateSbomWithPackageVersionResponse, Operations.AssociateSbomWithPackageVersionError>`
- **Wire**: `PUT /packages/{packageName}/versions/{versionName}/sbom`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateSbomWithPackageVersionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.AssociateSbomWithPackageVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateSbomWithPackageVersionRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `packageName` | `path` | `string` | yes |
| `versionName` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |
| `body` | `body` | `PackagesVersionsSbomRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PackagesVersionsSbomRequest` | `packagesVersionsSbomRequestSchema` | `src/models/packages-versions-sbom-request.ts` |
| `AssociateSbomWithPackageVersionResponse` | `associateSbomWithPackageVersionResponseSchema` | `src/models/associate-sbom-with-package-version-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### associateWirelessDeviceWithFuotaTask

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateWirelessDeviceWithFuotaTask(request: Operations.AssociateWirelessDeviceWithFuotaTaskRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.AssociateWirelessDeviceWithFuotaTaskError>`
- **Wire**: `PUT /fuota-tasks/{Id}/wireless-device`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.AssociateWirelessDeviceWithFuotaTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateWirelessDeviceWithFuotaTaskRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `body` | `body` | — | `FuotaTasksWirelessDeviceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FuotaTasksWirelessDeviceRequest` | `fuotaTasksWirelessDeviceRequestSchema` | `src/models/fuota-tasks-wireless-device-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### associateWirelessDeviceWithMulticastGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateWirelessDeviceWithMulticastGroup(request: Operations.AssociateWirelessDeviceWithMulticastGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.AssociateWirelessDeviceWithMulticastGroupError>`
- **Wire**: `PUT /multicast-groups/{Id}/wireless-device`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.AssociateWirelessDeviceWithMulticastGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateWirelessDeviceWithMulticastGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `body` | `body` | — | `MulticastGroupsWirelessDeviceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MulticastGroupsWirelessDeviceRequest` | `multicastGroupsWirelessDeviceRequestSchema` | `src/models/multicast-groups-wireless-device-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### closeTunnel

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `closeTunnel(request: Operations.CloseTunnelRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CloseTunnelError>`
- **Wire**: `POST /#CloseTunnel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.CloseTunnelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CloseTunnelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deleteConnection

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteConnection(request: Operations.DeleteConnectionRequest, options?: RequestOptions): ApiPromise<string, Operations.DeleteConnectionError>`
- **Wire**: `DELETE /connections/{clientId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.DeleteConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"forbiddenException"` [403] `ForbiddenException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteConnectionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clientId` | `path` | `string` | yes |
| `cleanSession` | `query` | `boolean` | no |
| `preventWillMessage` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteV2LoggingLevel

- **Signature**: `deleteV2LoggingLevel(request: Operations.DeleteV2LoggingLevelRequest, options?: RequestOptions): ApiPromise<string, Operations.DeleteV2LoggingLevelError>`
- **Wire**: `DELETE /v2LoggingLevel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.DeleteV2LoggingLevelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteV2LoggingLevelRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `targetType` | `query` | `TargetTypeVariantQipmwb` | yes |
| `targetName` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TargetTypeVariantQipmwb` | `targetTypeVariantQipmwbSchema` | `src/models/target-type-variant-qipmwb.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### deregisterWirelessDevice

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deregisterWirelessDevice(request: Operations.DeregisterWirelessDeviceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeregisterWirelessDeviceError>`
- **Wire**: `PATCH /wireless-devices/{Identifier}/deregister`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.DeregisterWirelessDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeregisterWirelessDeviceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `wirelessDeviceType` | `query` | `WirelessDeviceType` | `WirelessDeviceType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WirelessDeviceType` | `wirelessDeviceTypeSchema` | `src/models/wireless-device-type.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### describeEncryptionConfiguration

- **Signature**: `describeEncryptionConfiguration(options?: RequestOptions): ApiPromise<DescribeEncryptionConfigurationResponse, Operations.DescribeEncryptionConfigurationError>`
- **Wire**: `GET /encryption-configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeEncryptionConfigurationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.DescribeEncryptionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeEncryptionConfigurationResponse` | `describeEncryptionConfigurationResponseSchema` | `src/models/describe-encryption-configuration-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### describeTunnel

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeTunnel(request: Operations.DescribeTunnelRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeTunnelError>`
- **Wire**: `POST /#DescribeTunnel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.DescribeTunnelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeTunnelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTunnel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTunnel` | `xAmzTargetDescribeTunnelSchema` | `src/models/xamz-target-describe-tunnel.ts` |

### disassociateSbomFromPackageVersion

- **Signature**: `disassociateSbomFromPackageVersion(request: Operations.DisassociateSbomFromPackageVersionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DisassociateSbomFromPackageVersionError>`
- **Wire**: `DELETE /packages/{packageName}/versions/{versionName}/sbom`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.DisassociateSbomFromPackageVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateSbomFromPackageVersionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `packageName` | `path` | `string` | yes |
| `versionName` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getConnection

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getConnection(request: Operations.GetConnectionRequest, options?: RequestOptions): ApiPromise<GetConnectionResponse, Operations.GetConnectionError>`
- **Wire**: `GET /connections/{clientId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConnectionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"forbiddenException"` [403] `ForbiddenException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetConnectionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clientId` | `path` | `string` | yes |
| `includeSocketInformation` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConnectionResponse` | `getConnectionResponseSchema` | `src/models/get-connection-response.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getEventConfigurationByResourceTypes

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEventConfigurationByResourceTypes(options?: RequestOptions): ApiPromise<GetEventConfigurationByResourceTypesResponse, Operations.GetEventConfigurationByResourceTypesError>`
- **Wire**: `GET /event-configurations-resource-types`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEventConfigurationByResourceTypesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetEventConfigurationByResourceTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEventConfigurationByResourceTypesResponse` | `getEventConfigurationByResourceTypesResponseSchema` | `src/models/get-event-configuration-by-resource-types-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |

### getMetricConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getMetricConfiguration(options?: RequestOptions): ApiPromise<GetMetricConfigurationResponse, Operations.GetMetricConfigurationError>`
- **Wire**: `GET /metric-configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMetricConfigurationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetMetricConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMetricConfigurationResponse` | `getMetricConfigurationResponseSchema` | `src/models/get-metric-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### getMetrics

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getMetrics(request?: Operations.GetMetricsRequest, options?: RequestOptions): ApiPromise<GetMetricsResponse, Operations.GetMetricsError>`
- **Wire**: `POST /metrics`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetMetricsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetMetricsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MetricsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MetricsRequest` | `metricsRequestSchema` | `src/models/metrics-request.ts` |
| `GetMetricsResponse` | `getMetricsResponseSchema` | `src/models/get-metrics-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### getPackageConfiguration

- **Signature**: `getPackageConfiguration(options?: RequestOptions): ApiPromise<GetPackageConfigurationResponse, Operations.GetPackageConfigurationError>`
- **Wire**: `GET /package-configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPackageConfigurationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetPackageConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPackageConfigurationResponse` | `getPackageConfigurationResponseSchema` | `src/models/get-package-configuration-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getPosition

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPosition(request: Operations.GetPositionRequest, options?: RequestOptions): ApiPromise<GetPositionResponse, Operations.GetPositionError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /positions/{ResourceIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPositionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetPositionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPositionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceIdentifier` | `path` | `ResourceIdentifier` | `string` | yes |
| `resourceType` | `query` | — | `ResourceTypeAwsIoTOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeAwsIoTOperationsApi` | `resourceTypeAwsIoTOperationsApiSchema` | `src/models/resource-type-aws-io-toperations-api.ts` |
| `GetPositionResponse` | `getPositionResponseSchema` | `src/models/get-position-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### getPositionEstimate

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPositionEstimate(request?: Operations.GetPositionEstimateRequest, options?: RequestOptions): ApiPromise<GetPositionEstimateResponse, Operations.GetPositionEstimateError>`
- **Wire**: `POST /position-estimate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetPositionEstimateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetPositionEstimateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPositionEstimateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PositionEstimateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PositionEstimateRequest` | `positionEstimateRequestSchema` | `src/models/position-estimate-request.ts` |
| `GetPositionEstimateResponse` | `getPositionEstimateResponseSchema` | `src/models/get-position-estimate-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### getResourcePosition

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getResourcePosition(request: Operations.GetResourcePositionRequest, options?: RequestOptions): ApiPromise<GetResourcePositionResponse, Operations.GetResourcePositionError>`
- **Wire**: `GET /resource-positions/{ResourceIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetResourcePositionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetResourcePositionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetResourcePositionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceIdentifier` | `path` | `ResourceIdentifier` | `string` | yes |
| `resourceType` | `query` | — | `ResourceTypeAwsIoTOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeAwsIoTOperationsApi` | `resourceTypeAwsIoTOperationsApiSchema` | `src/models/resource-type-aws-io-toperations-api.ts` |
| `GetResourcePositionResponse` | `getResourcePositionResponseSchema` | `src/models/get-resource-position-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### getRetainedMessage

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRetainedMessage(request: Operations.GetRetainedMessageRequest, options?: RequestOptions): ApiPromise<GetRetainedMessageResponse, Operations.GetRetainedMessageError>`
- **Wire**: `GET /retainedMessage/{topic}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRetainedMessageResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetRetainedMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"methodNotAllowedException"` [405] `MethodNotAllowedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRetainedMessageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `topic` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRetainedMessageResponse` | `getRetainedMessageResponseSchema` | `src/models/get-retained-message-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `MethodNotAllowedException` | `methodNotAllowedExceptionSchema` | `src/models/method-not-allowed-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getServiceEndpoint

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getServiceEndpoint(request?: Operations.GetServiceEndpointRequest, options?: RequestOptions): ApiPromise<GetServiceEndpointResponse, Operations.GetServiceEndpointError>`
- **Wire**: `GET /service-endpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetServiceEndpointResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetServiceEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetServiceEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `serviceType` | `query` | `ServiceTypeGetServiceEndpoint` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ServiceTypeGetServiceEndpoint` | `serviceTypeGetServiceEndpointSchema` | `src/models/service-type-get-service-endpoint.ts` |
| `GetServiceEndpointResponse` | `getServiceEndpointResponseSchema` | `src/models/get-service-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### getSuiteRunReport

- **Server**: `quinary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSuiteRunReport(request: Operations.GetSuiteRunReportRequest, options?: RequestOptions): ApiPromise<GetSuiteRunReportResponse, Operations.GetSuiteRunReportError>`
- **Wire**: `GET /suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}/report`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSuiteRunReportResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetSuiteRunReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotdeviceadvisorInternalServerException"` [500] `ApiIotdeviceadvisorInternalServerException` · `"apiIotdeviceadvisorResourceNotFoundException"` [404] `ApiIotdeviceadvisorResourceNotFoundException` · `"apiIotdeviceadvisorValidationException"` [400] `ApiIotdeviceadvisorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSuiteRunReportRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `suiteDefinitionId` | `path` | `string` | yes |
| `suiteRunId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSuiteRunReportResponse` | `getSuiteRunReportResponseSchema` | `src/models/get-suite-run-report-response.ts` |
| `ApiIotdeviceadvisorInternalServerException` | `apiIotdeviceadvisorInternalServerExceptionSchema` | `src/models/api-iotdeviceadvisor-internal-server-exception.ts` |
| `ApiIotdeviceadvisorResourceNotFoundException` | `apiIotdeviceadvisorResourceNotFoundExceptionSchema` | `src/models/api-iotdeviceadvisor-resource-not-found-exception.ts` |
| `ApiIotdeviceadvisorValidationException` | `apiIotdeviceadvisorValidationExceptionSchema` | `src/models/api-iotdeviceadvisor-validation-exception.ts` |

### getThingConnectivityData

- **Signature**: `getThingConnectivityData(request: Operations.GetThingConnectivityDataRequest, options?: RequestOptions): ApiPromise<GetThingConnectivityDataResponse, Operations.GetThingConnectivityDataError>`
- **Wire**: `POST /things/{thingName}/connectivity-data`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetThingConnectivityDataResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetThingConnectivityDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"indexNotReadyException"` [400] `IndexNotReadyException` · `"internalFailureException"` [500] `InternalFailureException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetThingConnectivityDataRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `body` | `body` | `ThingsConnectivityDataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingsConnectivityDataRequest` | `thingsConnectivityDataRequestSchema` | `src/models/things-connectivity-data-request.ts` |
| `GetThingConnectivityDataResponse` | `getThingConnectivityDataResponseSchema` | `src/models/get-thing-connectivity-data-response.ts` |
| `IndexNotReadyException` | `indexNotReadyExceptionSchema` | `src/models/index-not-ready-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getV2LoggingOptions

- **Signature**: `getV2LoggingOptions(request?: Operations.GetV2LoggingOptionsRequest, options?: RequestOptions): ApiPromise<GetV2LoggingOptionsResponse, Operations.GetV2LoggingOptionsError>`
- **Wire**: `GET /v2LoggingOptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetV2LoggingOptionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetV2LoggingOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"notConfiguredException"` [404] `NotConfiguredException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetV2LoggingOptionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `verbose` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetV2LoggingOptionsResponse` | `getV2LoggingOptionsResponseSchema` | `src/models/get-v2-logging-options-response.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `NotConfiguredException` | `notConfiguredExceptionSchema` | `src/models/not-configured-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### getWirelessDeviceStatistics

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getWirelessDeviceStatistics(request: Operations.GetWirelessDeviceStatisticsRequest, options?: RequestOptions): ApiPromise<GetWirelessDeviceStatisticsResponse, Operations.GetWirelessDeviceStatisticsError>`
- **Wire**: `GET /wireless-devices/{WirelessDeviceId}/statistics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetWirelessDeviceStatisticsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetWirelessDeviceStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetWirelessDeviceStatisticsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `wirelessDeviceId` | `path` | `WirelessDeviceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetWirelessDeviceStatisticsResponse` | `getWirelessDeviceStatisticsResponseSchema` | `src/models/get-wireless-device-statistics-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### getWirelessGatewayFirmwareInformation

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getWirelessGatewayFirmwareInformation(request: Operations.GetWirelessGatewayFirmwareInformationRequest, options?: RequestOptions): ApiPromise<GetWirelessGatewayFirmwareInformationResponse, Operations.GetWirelessGatewayFirmwareInformationError>`
- **Wire**: `GET /wireless-gateways/{Id}/firmware-information`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetWirelessGatewayFirmwareInformationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetWirelessGatewayFirmwareInformationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetWirelessGatewayFirmwareInformationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetWirelessGatewayFirmwareInformationResponse` | `getWirelessGatewayFirmwareInformationResponseSchema` | `src/models/get-wireless-gateway-firmware-information-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### getWirelessGatewayStatistics

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getWirelessGatewayStatistics(request: Operations.GetWirelessGatewayStatisticsRequest, options?: RequestOptions): ApiPromise<GetWirelessGatewayStatisticsResponse, Operations.GetWirelessGatewayStatisticsError>`
- **Wire**: `GET /wireless-gateways/{WirelessGatewayId}/statistics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetWirelessGatewayStatisticsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.GetWirelessGatewayStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetWirelessGatewayStatisticsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `wirelessGatewayId` | `path` | `WirelessGatewayId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetWirelessGatewayStatisticsResponse` | `getWirelessGatewayStatisticsResponseSchema` | `src/models/get-wireless-gateway-statistics-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### listNamedShadowsForThing

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listNamedShadowsForThing(request: Operations.ListNamedShadowsForThingRequest, options?: RequestOptions): ApiPromise<ListNamedShadowsForThingResponse, Operations.ListNamedShadowsForThingError>`
- **Wire**: `GET /api/things/shadow/ListNamedShadowsForThing/{thingName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListNamedShadowsForThingResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.ListNamedShadowsForThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"methodNotAllowedException"` [405] `MethodNotAllowedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListNamedShadowsForThingRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `pageSize` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListNamedShadowsForThingResponse` | `listNamedShadowsForThingResponseSchema` | `src/models/list-named-shadows-for-thing-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `MethodNotAllowedException` | `methodNotAllowedExceptionSchema` | `src/models/method-not-allowed-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listRetainedMessages

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRetainedMessages(request?: Operations.ListRetainedMessagesRequest, options?: RequestOptions): ApiPromise<ListRetainedMessagesResponse, Operations.ListRetainedMessagesError>`
- **Wire**: `GET /retainedMessage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRetainedMessagesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.ListRetainedMessagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"methodNotAllowedException"` [405] `MethodNotAllowedException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRetainedMessagesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRetainedMessagesResponse` | `listRetainedMessagesResponseSchema` | `src/models/list-retained-messages-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `MethodNotAllowedException` | `methodNotAllowedExceptionSchema` | `src/models/method-not-allowed-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listSbomValidationResults

- **Signature**: `listSbomValidationResults(request: Operations.ListSbomValidationResultsRequest, options?: RequestOptions): ApiPromise<ListSbomValidationResultsResponse, Operations.ListSbomValidationResultsError>`
- **Wire**: `GET /packages/{packageName}/versions/{versionName}/sbom-validation-results`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSbomValidationResultsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.ListSbomValidationResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSbomValidationResultsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `packageName` | `path` | `string` | yes |
| `versionName` | `path` | `string` | yes |
| `validationResult` | `query` | `ValidationResultListSbomValidationResults` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ValidationResultListSbomValidationResults` | `validationResultListSbomValidationResultsSchema` | `src/models/validation-result-list-sbom-validation-results.ts` |
| `ListSbomValidationResultsResponse` | `listSbomValidationResultsResponseSchema` | `src/models/list-sbom-validation-results-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listSubscriptions

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSubscriptions(request: Operations.ListSubscriptionsRequest, options?: RequestOptions): ApiPromise<ListSubscriptionsResponse, Operations.ListSubscriptionsError>`
- **Wire**: `GET /connections/{clientId}/subscriptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSubscriptionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.ListSubscriptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"forbiddenException"` [403] `ForbiddenException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSubscriptionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clientId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSubscriptionsResponse` | `listSubscriptionsResponseSchema` | `src/models/list-subscriptions-response.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listThingPrincipalsV2

- **Signature**: `listThingPrincipalsV2(request: Operations.ListThingPrincipalsV2Request, options?: RequestOptions): ApiPromise<ListThingPrincipalsV2Response, Operations.ListThingPrincipalsV2Error>`
- **Wire**: `GET /things/{thingName}/principals-v2`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingPrincipalsV2Response`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.ListThingPrincipalsV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListThingPrincipalsV2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `thingPrincipalType` | `query` | `ThingPrincipalTypeListThingPrincipalsV2` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingPrincipalTypeListThingPrincipalsV2` | `thingPrincipalTypeListThingPrincipalsV2Schema` | `src/models/thing-principal-type-list-thing-principals-v2.ts` |
| `ListThingPrincipalsV2Response` | `listThingPrincipalsV2ResponseSchema` | `src/models/list-thing-principals-v2-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listTunnels

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTunnels(request: Operations.ListTunnelsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#ListTunnels`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotCoreError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ListTunnelsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTunnels` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTunnels` | `xAmzTargetListTunnelsSchema` | `src/models/xamz-target-list-tunnels.ts` |

### listV2LoggingLevels

- **Signature**: `listV2LoggingLevels(request?: Operations.ListV2LoggingLevelsRequest, options?: RequestOptions): ApiPromise<ListV2LoggingLevelsResponse, Operations.ListV2LoggingLevelsError>`
- **Wire**: `GET /v2LoggingLevel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListV2LoggingLevelsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.ListV2LoggingLevelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"notConfiguredException"` [404] `NotConfiguredException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListV2LoggingLevelsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `targetType` | `query` | `TargetTypeVariantQipmwb` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TargetTypeVariantQipmwb` | `targetTypeVariantQipmwbSchema` | `src/models/target-type-variant-qipmwb.ts` |
| `ListV2LoggingLevelsResponse` | `listV2LoggingLevelsResponseSchema` | `src/models/list-v2-logging-levels-response.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `NotConfiguredException` | `notConfiguredExceptionSchema` | `src/models/not-configured-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### listWirelessDeviceImportTasks

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listWirelessDeviceImportTasks(request?: Operations.ListWirelessDeviceImportTasksRequest, options?: RequestOptions): ApiPromise<ListWirelessDeviceImportTasksResponse, Operations.ListWirelessDeviceImportTasksError>`
- **Wire**: `GET /wireless_device_import_tasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListWirelessDeviceImportTasksResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.ListWirelessDeviceImportTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListWirelessDeviceImportTasksRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListWirelessDeviceImportTasksResponse` | `listWirelessDeviceImportTasksResponseSchema` | `src/models/list-wireless-device-import-tasks-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### openTunnel

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `openTunnel(request: Operations.OpenTunnelRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.OpenTunnelError>`
- **Wire**: `POST /#OpenTunnel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.OpenTunnelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.OpenTunnelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetOpenTunnel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetOpenTunnel` | `xAmzTargetOpenTunnelSchema` | `src/models/xamz-target-open-tunnel.ts` |

### publish

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `publish(request: Operations.PublishRequest, options?: RequestOptions): ApiPromise<string, Operations.PublishError>`
- **Wire**: `POST /topics/{topic}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.PublishError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"methodNotAllowedException"` [405] `MethodNotAllowedException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PublishRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `topic` | `path` | — | `string` | yes |
| `qos` | `query` | — | `number` | no |
| `retain` | `query` | — | `boolean` | no |
| `contentTypeQuery` | `query` | `contentType` | `string` | no |
| `responseTopic` | `query` | — | `string` | no |
| `messageExpiry` | `query` | — | `number` | no |
| `xAmzMqtt5UserProperties` | `header` | `x-amz-mqtt5-user-properties` | `string` | no |
| `xAmzMqtt5PayloadFormatIndicator` | `header` | `x-amz-mqtt5-payload-format-indicator` | `XAmzMqtt5PayloadFormatIndicator` | no |
| `xAmzMqtt5CorrelationData` | `header` | `x-amz-mqtt5-correlation-data` | `string` | no |
| `body` | `body` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzMqtt5PayloadFormatIndicator` | `xAmzMqtt5PayloadFormatIndicatorSchema` | `src/models/xamz-mqtt5-payload-format-indicator.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `MethodNotAllowedException` | `methodNotAllowedExceptionSchema` | `src/models/method-not-allowed-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### rotateTunnelAccessToken

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `rotateTunnelAccessToken(request: Operations.RotateTunnelAccessTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.RotateTunnelAccessTokenError>`
- **Wire**: `POST /#RotateTunnelAccessToken`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.RotateTunnelAccessTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RotateTunnelAccessTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRotateTunnelAccessToken` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRotateTunnelAccessToken` | `xAmzTargetRotateTunnelAccessTokenSchema` | `src/models/xamz-target-rotate-tunnel-access-token.ts` |

### sendDirectMessage

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sendDirectMessage(request: Operations.SendDirectMessageRequest, options?: RequestOptions): ApiPromise<SendDirectMessageResponse, Operations.SendDirectMessageError>`
- **Wire**: `POST /connections/{clientId}/messages`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SendDirectMessageResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.SendDirectMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"requestEntityTooLargeException"` [413] `RequestEntityTooLargeException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SendDirectMessageRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clientId` | `path` | — | `string` | yes |
| `topic` | `query` | — | `string` | yes |
| `contentTypeQuery` | `query` | `contentType` | `string` | no |
| `responseTopic` | `query` | — | `string` | no |
| `confirmation` | `query` | — | `boolean` | no |
| `timeout` | `query` | — | `number` | no |
| `xAmzMqtt5UserProperties` | `header` | `x-amz-mqtt5-user-properties` | `string` | no |
| `xAmzMqtt5PayloadFormatIndicator` | `header` | `x-amz-mqtt5-payload-format-indicator` | `XAmzMqtt5PayloadFormatIndicator` | no |
| `xAmzMqtt5CorrelationData` | `header` | `x-amz-mqtt5-correlation-data` | `string` | no |
| `body` | `body` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzMqtt5PayloadFormatIndicator` | `xAmzMqtt5PayloadFormatIndicatorSchema` | `src/models/xamz-mqtt5-payload-format-indicator.ts` |
| `SendDirectMessageResponse` | `sendDirectMessageResponseSchema` | `src/models/send-direct-message-response.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `RequestEntityTooLargeException` | `requestEntityTooLargeExceptionSchema` | `src/models/request-entity-too-large-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### setV2LoggingLevel

- **Signature**: `setV2LoggingLevel(request?: Operations.SetV2LoggingLevelRequest, options?: RequestOptions): ApiPromise<string, Operations.SetV2LoggingLevelError>`
- **Wire**: `POST /v2LoggingLevel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.SetV2LoggingLevelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"notConfiguredException"` [404] `NotConfiguredException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetV2LoggingLevelRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V2LoggingLevelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2LoggingLevelRequest` | `v2LoggingLevelRequestSchema` | `src/models/v2-logging-level-request.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotConfiguredException` | `notConfiguredExceptionSchema` | `src/models/not-configured-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### setV2LoggingOptions

- **Signature**: `setV2LoggingOptions(request?: Operations.SetV2LoggingOptionsRequest, options?: RequestOptions): ApiPromise<string, Operations.SetV2LoggingOptionsError>`
- **Wire**: `POST /v2LoggingOptions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.SetV2LoggingOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetV2LoggingOptionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V2LoggingOptionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2LoggingOptionsRequest` | `v2LoggingOptionsRequestSchema` | `src/models/v2-logging-options-request.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### startBulkAssociateWirelessDeviceWithMulticastGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startBulkAssociateWirelessDeviceWithMulticastGroup(request: Operations.StartBulkAssociateWirelessDeviceWithMulticastGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.StartBulkAssociateWirelessDeviceWithMulticastGroupError>`
- **Wire**: `PATCH /multicast-groups/{Id}/bulk`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.StartBulkAssociateWirelessDeviceWithMulticastGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartBulkAssociateWirelessDeviceWithMulticastGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `body` | `body` | — | `MulticastGroupsBulkRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MulticastGroupsBulkRequest` | `multicastGroupsBulkRequestSchema` | `src/models/multicast-groups-bulk-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### startBulkDisassociateWirelessDeviceFromMulticastGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startBulkDisassociateWirelessDeviceFromMulticastGroup(request: Operations.StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.StartBulkDisassociateWirelessDeviceFromMulticastGroupError>`
- **Wire**: `POST /multicast-groups/{Id}/bulk`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.StartBulkDisassociateWirelessDeviceFromMulticastGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `body` | `body` | — | `MulticastGroupsBulkRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MulticastGroupsBulkRequest` | `multicastGroupsBulkRequestSchema` | `src/models/multicast-groups-bulk-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### startSingleWirelessDeviceImportTask

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startSingleWirelessDeviceImportTask(request?: Operations.StartSingleWirelessDeviceImportTaskRequest, options?: RequestOptions): ApiPromise<StartSingleWirelessDeviceImportTaskResponse, Operations.StartSingleWirelessDeviceImportTaskError>`
- **Wire**: `POST /wireless_single_device_import_task`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartSingleWirelessDeviceImportTaskResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.StartSingleWirelessDeviceImportTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartSingleWirelessDeviceImportTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `WirelessSingleDeviceImportTaskRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WirelessSingleDeviceImportTaskRequest` | `wirelessSingleDeviceImportTaskRequestSchema` | `src/models/wireless-single-device-import-task-request.ts` |
| `StartSingleWirelessDeviceImportTaskResponse` | `startSingleWirelessDeviceImportTaskResponseSchema` | `src/models/start-single-wireless-device-import-task-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### stopSuiteRun

- **Server**: `quinary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopSuiteRun(request: Operations.StopSuiteRunRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.StopSuiteRunError>`
- **Wire**: `POST /suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}/stop`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.StopSuiteRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotdeviceadvisorInternalServerException"` [500] `ApiIotdeviceadvisorInternalServerException` · `"apiIotdeviceadvisorResourceNotFoundException"` [404] `ApiIotdeviceadvisorResourceNotFoundException` · `"apiIotdeviceadvisorValidationException"` [400] `ApiIotdeviceadvisorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopSuiteRunRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `suiteDefinitionId` | `path` | `string` | yes |
| `suiteRunId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiIotdeviceadvisorInternalServerException` | `apiIotdeviceadvisorInternalServerExceptionSchema` | `src/models/api-iotdeviceadvisor-internal-server-exception.ts` |
| `ApiIotdeviceadvisorResourceNotFoundException` | `apiIotdeviceadvisorResourceNotFoundExceptionSchema` | `src/models/api-iotdeviceadvisor-resource-not-found-exception.ts` |
| `ApiIotdeviceadvisorValidationException` | `apiIotdeviceadvisorValidationExceptionSchema` | `src/models/api-iotdeviceadvisor-validation-exception.ts` |

### testWirelessDevice

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `testWirelessDevice(request: Operations.TestWirelessDeviceRequest, options?: RequestOptions): ApiPromise<TestWirelessDeviceResponse, Operations.TestWirelessDeviceError>`
- **Wire**: `POST /wireless-devices/{Id}/test`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TestWirelessDeviceResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.TestWirelessDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TestWirelessDeviceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TestWirelessDeviceResponse` | `testWirelessDeviceResponseSchema` | `src/models/test-wireless-device-response.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### updateEncryptionConfiguration

- **Signature**: `updateEncryptionConfiguration(request?: Operations.UpdateEncryptionConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdateEncryptionConfigurationError>`
- **Wire**: `PATCH /encryption-configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.UpdateEncryptionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateEncryptionConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EncryptionConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EncryptionConfigurationRequest` | `encryptionConfigurationRequestSchema` | `src/models/encryption-configuration-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateEventConfigurationByResourceTypes

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateEventConfigurationByResourceTypes(request?: Operations.UpdateEventConfigurationByResourceTypesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdateEventConfigurationByResourceTypesError>`
- **Wire**: `PATCH /event-configurations-resource-types`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.UpdateEventConfigurationByResourceTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateEventConfigurationByResourceTypesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetEventConfigurationByResourceTypesResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEventConfigurationByResourceTypesResponse` | `getEventConfigurationByResourceTypesResponseSchema` | `src/models/get-event-configuration-by-resource-types-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### updateMetricConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateMetricConfiguration(request?: Operations.UpdateMetricConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdateMetricConfigurationError>`
- **Wire**: `PUT /metric-configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.UpdateMetricConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateMetricConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetMetricConfigurationResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMetricConfigurationResponse` | `getMetricConfigurationResponseSchema` | `src/models/get-metric-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### updatePackageConfiguration

- **Signature**: `updatePackageConfiguration(request?: Operations.UpdatePackageConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdatePackageConfigurationError>`
- **Wire**: `PATCH /package-configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.UpdatePackageConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdatePackageConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clientToken` | `query` | `string` | no |
| `body` | `body` | `GetPackageConfigurationResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPackageConfigurationResponse` | `getPackageConfigurationResponseSchema` | `src/models/get-package-configuration-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updatePosition

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updatePosition(request: Operations.UpdatePositionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdatePositionError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `PATCH /positions/{ResourceIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.UpdatePositionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdatePositionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceIdentifier` | `path` | `ResourceIdentifier` | `string` | yes |
| `resourceType` | `query` | — | `ResourceTypeAwsIoTOperationsApi` | yes |
| `body` | `body` | — | `PositionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeAwsIoTOperationsApi` | `resourceTypeAwsIoTOperationsApiSchema` | `src/models/resource-type-aws-io-toperations-api.ts` |
| `PositionsRequest` | `positionsRequestSchema` | `src/models/positions-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### updateResourcePosition

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateResourcePosition(request: Operations.UpdateResourcePositionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdateResourcePositionError>`
- **Wire**: `PATCH /resource-positions/{ResourceIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Operations.UpdateResourcePositionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateResourcePositionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceIdentifier` | `path` | `ResourceIdentifier` | `string` | yes |
| `resourceType` | `query` | — | `ResourceTypeAwsIoTOperationsApi` | yes |
| `body` | `body` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeAwsIoTOperationsApi` | `resourceTypeAwsIoTOperationsApiSchema` | `src/models/resource-type-aws-io-toperations-api.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

