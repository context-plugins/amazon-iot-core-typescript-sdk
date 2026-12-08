<!-- Generated file — do not edit; regenerated with the SDK. -->

# Commands — operations

Accessor: `client.commands` · Source: `src/resources/commands.ts` · 5 operations · Request and error types: namespace `Commands`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCommand

- **Signature**: `createCommand(request: Commands.CreateCommandRequest, options?: RequestOptions): ApiPromise<CreateCommandResponse, Commands.CreateCommandError>`
- **Wire**: `PUT /commands/{commandId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCommandResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Commands.CreateCommandError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Commands.CreateCommandRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `commandId` | `path` | `string` | yes |
| `body` | `body` | `CommandsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CommandsRequest` | `commandsRequestSchema` | `src/models/commands-request.ts` |
| `CreateCommandResponse` | `createCommandResponseSchema` | `src/models/create-command-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteCommand

- **Signature**: `deleteCommand(request: Commands.DeleteCommandRequest, options?: RequestOptions): ApiPromise<DeleteCommandResponse, Commands.DeleteCommandError>`
- **Wire**: `DELETE /commands/{commandId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteCommandResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Commands.DeleteCommandError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Commands.DeleteCommandRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `commandId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteCommandResponse` | `deleteCommandResponseSchema` | `src/models/delete-command-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getCommand

- **Signature**: `getCommand(request: Commands.GetCommandRequest, options?: RequestOptions): ApiPromise<GetCommandResponse, Commands.GetCommandError>`
- **Wire**: `GET /commands/{commandId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCommandResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Commands.GetCommandError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Commands.GetCommandRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `commandId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCommandResponse` | `getCommandResponseSchema` | `src/models/get-command-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listCommands

- **Signature**: `listCommands(request?: Commands.ListCommandsRequest, options?: RequestOptions): ApiPromise<ListCommandsResponse, Commands.ListCommandsError>`
- **Wire**: `GET /commands`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCommandsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Commands.ListCommandsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Commands.ListCommandsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `namespace` | `query` | `NamespaceListCommands` | no |
| `commandParameterName` | `query` | `string` | no |
| `sortOrder` | `query` | `SortOrderAwsIoTCommandsApi` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NamespaceListCommands` | `namespaceListCommandsSchema` | `src/models/namespace-list-commands.ts` |
| `SortOrderAwsIoTCommandsApi` | `sortOrderAwsIoTCommandsApiSchema` | `src/models/sort-order-aws-io-tcommands-api.ts` |
| `ListCommandsResponse` | `listCommandsResponseSchema` | `src/models/list-commands-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateCommand

- **Signature**: `updateCommand(request: Commands.UpdateCommandRequest, options?: RequestOptions): ApiPromise<UpdateCommandResponse, Commands.UpdateCommandError>`
- **Wire**: `PATCH /commands/{commandId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCommandResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Commands.UpdateCommandError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Commands.UpdateCommandRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `commandId` | `path` | `string` | yes |
| `body` | `body` | `CommandsRequestUpdateCommand` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CommandsRequestUpdateCommand` | `commandsRequestUpdateCommandSchema` | `src/models/commands-request-update-command.ts` |
| `UpdateCommandResponse` | `updateCommandResponseSchema` | `src/models/update-command-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

