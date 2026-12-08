<!-- Generated file — do not edit; regenerated with the SDK. -->

# EventConfigurations — operations

Accessor: `client.eventConfigurations` · Source: `src/resources/event-configurations.ts` · 4 operations · Request and error types: namespace `EventConfigurations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeEventConfigurations

- **Signature**: `describeEventConfigurations(options?: RequestOptions): ApiPromise<DescribeEventConfigurationsResponse, EventConfigurations.DescribeEventConfigurationsError>`
- **Wire**: `GET /event-configurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeEventConfigurationsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `EventConfigurations.DescribeEventConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeEventConfigurationsResponse` | `describeEventConfigurationsResponseSchema` | `src/models/describe-event-configurations-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getResourceEventConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getResourceEventConfiguration(request: EventConfigurations.GetResourceEventConfigurationRequest, options?: RequestOptions): ApiPromise<GetResourceEventConfigurationResponse, EventConfigurations.GetResourceEventConfigurationError>`
- **Wire**: `GET /event-configurations/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetResourceEventConfigurationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `EventConfigurations.GetResourceEventConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventConfigurations.GetResourceEventConfigurationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `identifierType` | `query` | — | `IdentifierType` | yes |
| `partnerType` | `query` | — | `PartnerType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentifierType` | `identifierTypeSchema` | `src/models/identifier-type.ts` |
| `PartnerType` | `partnerTypeSchema` | `src/models/partner-type.ts` |
| `GetResourceEventConfigurationResponse` | `getResourceEventConfigurationResponseSchema` | `src/models/get-resource-event-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### updateEventConfigurations

- **Signature**: `updateEventConfigurations(request?: EventConfigurations.UpdateEventConfigurationsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, EventConfigurations.UpdateEventConfigurationsError>`
- **Wire**: `PATCH /event-configurations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `EventConfigurations.UpdateEventConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventConfigurations.UpdateEventConfigurationsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EventConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventConfigurationsRequest` | `eventConfigurationsRequestSchema` | `src/models/event-configurations-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### updateResourceEventConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateResourceEventConfiguration(request: EventConfigurations.UpdateResourceEventConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, EventConfigurations.UpdateResourceEventConfigurationError>`
- **Wire**: `PATCH /event-configurations/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `EventConfigurations.UpdateResourceEventConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventConfigurations.UpdateResourceEventConfigurationRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `identifierType` | `query` | — | `IdentifierType` | yes |
| `partnerType` | `query` | — | `PartnerType` | no |
| `body` | `body` | — | `GetResourceEventConfigurationResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentifierType` | `identifierTypeSchema` | `src/models/identifier-type.ts` |
| `PartnerType` | `partnerTypeSchema` | `src/models/partner-type.ts` |
| `GetResourceEventConfigurationResponse` | `getResourceEventConfigurationResponseSchema` | `src/models/get-resource-event-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

