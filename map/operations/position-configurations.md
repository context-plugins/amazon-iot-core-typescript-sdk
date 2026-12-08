<!-- Generated file — do not edit; regenerated with the SDK. -->

# PositionConfigurations — operations

Accessor: `client.positionConfigurations` · Source: `src/resources/position-configurations.ts` · 3 operations · Request and error types: namespace `PositionConfigurations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getPositionConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPositionConfiguration(request: PositionConfigurations.GetPositionConfigurationRequest, options?: RequestOptions): ApiPromise<GetPositionConfigurationResponse, PositionConfigurations.GetPositionConfigurationError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /position-configurations/{ResourceIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPositionConfigurationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `PositionConfigurations.GetPositionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PositionConfigurations.GetPositionConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceIdentifier` | `path` | `ResourceIdentifier` | `string` | yes |
| `resourceType` | `query` | — | `ResourceTypeVariantUnjwsy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeVariantUnjwsy` | `resourceTypeVariantUnjwsySchema` | `src/models/resource-type-variant-unjwsy.ts` |
| `GetPositionConfigurationResponse` | `getPositionConfigurationResponseSchema` | `src/models/get-position-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### listPositionConfigurations

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPositionConfigurations(request?: PositionConfigurations.ListPositionConfigurationsRequest, options?: RequestOptions): ApiPromise<ListPositionConfigurationsResponse, PositionConfigurations.ListPositionConfigurationsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /position-configurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPositionConfigurationsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `PositionConfigurations.ListPositionConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PositionConfigurations.ListPositionConfigurationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceType` | `query` | `ResourceTypeVariantUnjwsy` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeVariantUnjwsy` | `resourceTypeVariantUnjwsySchema` | `src/models/resource-type-variant-unjwsy.ts` |
| `ListPositionConfigurationsResponse` | `listPositionConfigurationsResponseSchema` | `src/models/list-position-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### putPositionConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putPositionConfiguration(request: PositionConfigurations.PutPositionConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, PositionConfigurations.PutPositionConfigurationError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `PUT /position-configurations/{ResourceIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `PositionConfigurations.PutPositionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PositionConfigurations.PutPositionConfigurationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceIdentifier` | `path` | `ResourceIdentifier` | `string` | yes |
| `resourceType` | `query` | — | `ResourceTypeVariantUnjwsy` | yes |
| `body` | `body` | — | `PositionConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeVariantUnjwsy` | `resourceTypeVariantUnjwsySchema` | `src/models/resource-type-variant-unjwsy.ts` |
| `PositionConfigurationsRequest` | `positionConfigurationsRequestSchema` | `src/models/position-configurations-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

