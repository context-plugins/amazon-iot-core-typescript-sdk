<!-- Generated file — do not edit; regenerated with the SDK. -->

# CommandExecutions — operations

Accessor: `client.commandExecutions` · Source: `src/resources/command-executions.ts` · 3 operations · Request and error types: namespace `CommandExecutions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteCommandExecution

- **Signature**: `deleteCommandExecution(request: CommandExecutions.DeleteCommandExecutionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CommandExecutions.DeleteCommandExecutionError>`
- **Wire**: `DELETE /command-executions/{executionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CommandExecutions.DeleteCommandExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommandExecutions.DeleteCommandExecutionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `executionId` | `path` | `string` | yes |
| `targetArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getCommandExecution

- **Signature**: `getCommandExecution(request: CommandExecutions.GetCommandExecutionRequest, options?: RequestOptions): ApiPromise<GetCommandExecutionResponse, CommandExecutions.GetCommandExecutionError>`
- **Wire**: `GET /command-executions/{executionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCommandExecutionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CommandExecutions.GetCommandExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommandExecutions.GetCommandExecutionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `executionId` | `path` | `string` | yes |
| `targetArn` | `query` | `string` | yes |
| `includeResult` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCommandExecutionResponse` | `getCommandExecutionResponseSchema` | `src/models/get-command-execution-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listCommandExecutions

- **Signature**: `listCommandExecutions(request?: CommandExecutions.ListCommandExecutionsRequest, options?: RequestOptions): ApiPromise<ListCommandExecutionsResponse, CommandExecutions.ListCommandExecutionsError>`
- **Wire**: `POST /command-executions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCommandExecutionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CommandExecutions.ListCommandExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommandExecutions.ListCommandExecutionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `CommandExecutionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CommandExecutionsRequest` | `commandExecutionsRequestSchema` | `src/models/command-executions-request.ts` |
| `ListCommandExecutionsResponse` | `listCommandExecutionsResponseSchema` | `src/models/list-command-executions-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

