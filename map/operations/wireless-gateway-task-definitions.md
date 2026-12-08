<!-- Generated file — do not edit; regenerated with the SDK. -->

# WirelessGatewayTaskDefinitions — operations

Accessor: `client.wirelessGatewayTaskDefinitions` · Source: `src/resources/wireless-gateway-task-definitions.ts` · 4 operations · Request and error types: namespace `WirelessGatewayTaskDefinitions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWirelessGatewayTaskDefinition

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createWirelessGatewayTaskDefinition(request?: WirelessGatewayTaskDefinitions.CreateWirelessGatewayTaskDefinitionRequest, options?: RequestOptions): ApiPromise<CreateWirelessGatewayTaskDefinitionResponse, WirelessGatewayTaskDefinitions.CreateWirelessGatewayTaskDefinitionError>`
- **Wire**: `POST /wireless-gateway-task-definitions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateWirelessGatewayTaskDefinitionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `WirelessGatewayTaskDefinitions.CreateWirelessGatewayTaskDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WirelessGatewayTaskDefinitions.CreateWirelessGatewayTaskDefinitionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `WirelessGatewayTaskDefinitionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WirelessGatewayTaskDefinitionsRequest` | `wirelessGatewayTaskDefinitionsRequestSchema` | `src/models/wireless-gateway-task-definitions-request.ts` |
| `CreateWirelessGatewayTaskDefinitionResponse` | `createWirelessGatewayTaskDefinitionResponseSchema` | `src/models/create-wireless-gateway-task-definition-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### deleteWirelessGatewayTaskDefinition

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteWirelessGatewayTaskDefinition(request: WirelessGatewayTaskDefinitions.DeleteWirelessGatewayTaskDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, WirelessGatewayTaskDefinitions.DeleteWirelessGatewayTaskDefinitionError>`
- **Wire**: `DELETE /wireless-gateway-task-definitions/{Id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `WirelessGatewayTaskDefinitions.DeleteWirelessGatewayTaskDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WirelessGatewayTaskDefinitions.DeleteWirelessGatewayTaskDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### getWirelessGatewayTaskDefinition

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getWirelessGatewayTaskDefinition(request: WirelessGatewayTaskDefinitions.GetWirelessGatewayTaskDefinitionRequest, options?: RequestOptions): ApiPromise<GetWirelessGatewayTaskDefinitionResponse, WirelessGatewayTaskDefinitions.GetWirelessGatewayTaskDefinitionError>`
- **Wire**: `GET /wireless-gateway-task-definitions/{Id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetWirelessGatewayTaskDefinitionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `WirelessGatewayTaskDefinitions.GetWirelessGatewayTaskDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WirelessGatewayTaskDefinitions.GetWirelessGatewayTaskDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetWirelessGatewayTaskDefinitionResponse` | `getWirelessGatewayTaskDefinitionResponseSchema` | `src/models/get-wireless-gateway-task-definition-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### listWirelessGatewayTaskDefinitions

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listWirelessGatewayTaskDefinitions(request?: WirelessGatewayTaskDefinitions.ListWirelessGatewayTaskDefinitionsRequest, options?: RequestOptions): ApiPromise<ListWirelessGatewayTaskDefinitionsResponse, WirelessGatewayTaskDefinitions.ListWirelessGatewayTaskDefinitionsError>`
- **Wire**: `GET /wireless-gateway-task-definitions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListWirelessGatewayTaskDefinitionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `WirelessGatewayTaskDefinitions.ListWirelessGatewayTaskDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WirelessGatewayTaskDefinitions.ListWirelessGatewayTaskDefinitionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `taskDefinitionType` | `query` | `TaskDefinitionType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TaskDefinitionType` | `taskDefinitionTypeSchema` | `src/models/task-definition-type.ts` |
| `ListWirelessGatewayTaskDefinitionsResponse` | `listWirelessGatewayTaskDefinitionsResponseSchema` | `src/models/list-wireless-gateway-task-definitions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

