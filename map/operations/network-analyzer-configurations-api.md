<!-- Generated file — do not edit; regenerated with the SDK. -->

# NetworkAnalyzerConfigurationsApi — operations

Accessor: `client.networkAnalyzerConfigurationsApi` · Source: `src/resources/network-analyzer-configurations-api.ts` · 5 operations · Request and error types: namespace `NetworkAnalyzerConfigurationsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createNetworkAnalyzerConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createNetworkAnalyzerConfiguration(request?: NetworkAnalyzerConfigurationsApi.CreateNetworkAnalyzerConfigurationRequest, options?: RequestOptions): ApiPromise<CreateNetworkAnalyzerConfigurationResponse, NetworkAnalyzerConfigurationsApi.CreateNetworkAnalyzerConfigurationError>`
- **Wire**: `POST /network-analyzer-configurations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateNetworkAnalyzerConfigurationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `NetworkAnalyzerConfigurationsApi.CreateNetworkAnalyzerConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkAnalyzerConfigurationsApi.CreateNetworkAnalyzerConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NetworkAnalyzerConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkAnalyzerConfigurationsRequest` | `networkAnalyzerConfigurationsRequestSchema` | `src/models/network-analyzer-configurations-request.ts` |
| `CreateNetworkAnalyzerConfigurationResponse` | `createNetworkAnalyzerConfigurationResponseSchema` | `src/models/create-network-analyzer-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### deleteNetworkAnalyzerConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteNetworkAnalyzerConfiguration(request: NetworkAnalyzerConfigurationsApi.DeleteNetworkAnalyzerConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, NetworkAnalyzerConfigurationsApi.DeleteNetworkAnalyzerConfigurationError>`
- **Wire**: `DELETE /network-analyzer-configurations/{ConfigurationName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `NetworkAnalyzerConfigurationsApi.DeleteNetworkAnalyzerConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkAnalyzerConfigurationsApi.DeleteNetworkAnalyzerConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `configurationName` | `path` | `ConfigurationName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### getNetworkAnalyzerConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNetworkAnalyzerConfiguration(request: NetworkAnalyzerConfigurationsApi.GetNetworkAnalyzerConfigurationRequest, options?: RequestOptions): ApiPromise<GetNetworkAnalyzerConfigurationResponse, NetworkAnalyzerConfigurationsApi.GetNetworkAnalyzerConfigurationError>`
- **Wire**: `GET /network-analyzer-configurations/{ConfigurationName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetNetworkAnalyzerConfigurationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `NetworkAnalyzerConfigurationsApi.GetNetworkAnalyzerConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkAnalyzerConfigurationsApi.GetNetworkAnalyzerConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `configurationName` | `path` | `ConfigurationName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetNetworkAnalyzerConfigurationResponse` | `getNetworkAnalyzerConfigurationResponseSchema` | `src/models/get-network-analyzer-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### listNetworkAnalyzerConfigurations

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listNetworkAnalyzerConfigurations(request?: NetworkAnalyzerConfigurationsApi.ListNetworkAnalyzerConfigurationsRequest, options?: RequestOptions): ApiPromise<ListNetworkAnalyzerConfigurationsResponse, NetworkAnalyzerConfigurationsApi.ListNetworkAnalyzerConfigurationsError>`
- **Wire**: `GET /network-analyzer-configurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListNetworkAnalyzerConfigurationsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `NetworkAnalyzerConfigurationsApi.ListNetworkAnalyzerConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkAnalyzerConfigurationsApi.ListNetworkAnalyzerConfigurationsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListNetworkAnalyzerConfigurationsResponse` | `listNetworkAnalyzerConfigurationsResponseSchema` | `src/models/list-network-analyzer-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### updateNetworkAnalyzerConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateNetworkAnalyzerConfiguration(request: NetworkAnalyzerConfigurationsApi.UpdateNetworkAnalyzerConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, NetworkAnalyzerConfigurationsApi.UpdateNetworkAnalyzerConfigurationError>`
- **Wire**: `PATCH /network-analyzer-configurations/{ConfigurationName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `NetworkAnalyzerConfigurationsApi.UpdateNetworkAnalyzerConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkAnalyzerConfigurationsApi.UpdateNetworkAnalyzerConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `configurationName` | `path` | `ConfigurationName` | `string` | yes |
| `body` | `body` | — | `NetworkAnalyzerConfigurationsRequestUpdateNetworkAnalyzerConfiguration` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NetworkAnalyzerConfigurationsRequestUpdateNetworkAnalyzerConfiguration` | `networkAnalyzerConfigurationsRequestUpdateNetworkAnalyzerConfigurationSchema` | `src/models/network-analyzer-configurations-request-update-network-analyzer-configuration.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

