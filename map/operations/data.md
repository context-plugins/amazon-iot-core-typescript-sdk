<!-- Generated file — do not edit; regenerated with the SDK. -->

# Data — operations

Accessor: `client.data` · Source: `src/resources/data.ts` · 4 operations · Request and error types: namespace `Data`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteQueuedMessages

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteQueuedMessages(request: Data.DeleteQueuedMessagesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Data.DeleteQueuedMessagesError>`
- **Wire**: `DELETE /wireless-devices/{Id}/data`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Data.DeleteQueuedMessagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Data.DeleteQueuedMessagesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `messageId` | `query` | — | `string` | yes |
| `wirelessDeviceType` | `query` | `WirelessDeviceType` | `WirelessDeviceType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WirelessDeviceType` | `wirelessDeviceTypeSchema` | `src/models/wireless-device-type.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### listQueuedMessages

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listQueuedMessages(request: Data.ListQueuedMessagesRequest, options?: RequestOptions): ApiPromise<ListQueuedMessagesResponse, Data.ListQueuedMessagesError>`
- **Wire**: `GET /wireless-devices/{Id}/data`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListQueuedMessagesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Data.ListQueuedMessagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Data.ListQueuedMessagesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `wirelessDeviceType` | `query` | `WirelessDeviceType` | `WirelessDeviceType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WirelessDeviceType` | `wirelessDeviceTypeSchema` | `src/models/wireless-device-type.ts` |
| `ListQueuedMessagesResponse` | `listQueuedMessagesResponseSchema` | `src/models/list-queued-messages-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### sendDataToMulticastGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sendDataToMulticastGroup(request: Data.SendDataToMulticastGroupRequest, options?: RequestOptions): ApiPromise<SendDataToMulticastGroupResponse, Data.SendDataToMulticastGroupError>`
- **Wire**: `POST /multicast-groups/{Id}/data`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SendDataToMulticastGroupResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Data.SendDataToMulticastGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Data.SendDataToMulticastGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `body` | `body` | — | `MulticastGroupsDataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MulticastGroupsDataRequest` | `multicastGroupsDataRequestSchema` | `src/models/multicast-groups-data-request.ts` |
| `SendDataToMulticastGroupResponse` | `sendDataToMulticastGroupResponseSchema` | `src/models/send-data-to-multicast-group-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### sendDataToWirelessDevice

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sendDataToWirelessDevice(request: Data.SendDataToWirelessDeviceRequest, options?: RequestOptions): ApiPromise<SendDataToWirelessDeviceResponse, Data.SendDataToWirelessDeviceError>`
- **Wire**: `POST /wireless-devices/{Id}/data`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SendDataToWirelessDeviceResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Data.SendDataToWirelessDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Data.SendDataToWirelessDeviceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `body` | `body` | — | `WirelessDevicesDataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WirelessDevicesDataRequest` | `wirelessDevicesDataRequestSchema` | `src/models/wireless-devices-data-request.ts` |
| `SendDataToWirelessDeviceResponse` | `sendDataToWirelessDeviceResponseSchema` | `src/models/send-data-to-wireless-device-response.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

