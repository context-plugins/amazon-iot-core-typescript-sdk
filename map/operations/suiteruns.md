<!-- Generated file — do not edit; regenerated with the SDK. -->

# Suiteruns — operations

Accessor: `client.suiteruns` · Source: `src/resources/suiteruns.ts` · 3 operations · Request and error types: namespace `Suiteruns`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSuiteRun

- **Server**: `quinary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSuiteRun(request: Suiteruns.GetSuiteRunRequest, options?: RequestOptions): ApiPromise<GetSuiteRunResponse, Suiteruns.GetSuiteRunError>`
- **Wire**: `GET /suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSuiteRunResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Suiteruns.GetSuiteRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotdeviceadvisorInternalServerException"` [500] `ApiIotdeviceadvisorInternalServerException` · `"apiIotdeviceadvisorResourceNotFoundException"` [404] `ApiIotdeviceadvisorResourceNotFoundException` · `"apiIotdeviceadvisorValidationException"` [400] `ApiIotdeviceadvisorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Suiteruns.GetSuiteRunRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `suiteDefinitionId` | `path` | `string` | yes |
| `suiteRunId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSuiteRunResponse` | `getSuiteRunResponseSchema` | `src/models/get-suite-run-response.ts` |
| `ApiIotdeviceadvisorInternalServerException` | `apiIotdeviceadvisorInternalServerExceptionSchema` | `src/models/api-iotdeviceadvisor-internal-server-exception.ts` |
| `ApiIotdeviceadvisorResourceNotFoundException` | `apiIotdeviceadvisorResourceNotFoundExceptionSchema` | `src/models/api-iotdeviceadvisor-resource-not-found-exception.ts` |
| `ApiIotdeviceadvisorValidationException` | `apiIotdeviceadvisorValidationExceptionSchema` | `src/models/api-iotdeviceadvisor-validation-exception.ts` |

### listSuiteRuns

- **Server**: `quinary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSuiteRuns(request?: Suiteruns.ListSuiteRunsRequest, options?: RequestOptions): ApiPromise<ListSuiteRunsResponse, Suiteruns.ListSuiteRunsError>`
- **Wire**: `GET /suiteRuns`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSuiteRunsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Suiteruns.ListSuiteRunsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotdeviceadvisorInternalServerException"` [500] `ApiIotdeviceadvisorInternalServerException` · `"apiIotdeviceadvisorValidationException"` [400] `ApiIotdeviceadvisorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Suiteruns.ListSuiteRunsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `suiteDefinitionId` | `query` | `string` | no |
| `suiteDefinitionVersion` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSuiteRunsResponse` | `listSuiteRunsResponseSchema` | `src/models/list-suite-runs-response.ts` |
| `ApiIotdeviceadvisorInternalServerException` | `apiIotdeviceadvisorInternalServerExceptionSchema` | `src/models/api-iotdeviceadvisor-internal-server-exception.ts` |
| `ApiIotdeviceadvisorValidationException` | `apiIotdeviceadvisorValidationExceptionSchema` | `src/models/api-iotdeviceadvisor-validation-exception.ts` |

### startSuiteRun

- **Server**: `quinary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startSuiteRun(request: Suiteruns.StartSuiteRunRequest, options?: RequestOptions): ApiPromise<StartSuiteRunResponse, Suiteruns.StartSuiteRunError>`
- **Wire**: `POST /suiteDefinitions/{suiteDefinitionId}/suiteRuns`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartSuiteRunResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Suiteruns.StartSuiteRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotdeviceadvisorConflictException"` [400] `ApiIotdeviceadvisorConflictException` · `"apiIotdeviceadvisorInternalServerException"` [500] `ApiIotdeviceadvisorInternalServerException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Suiteruns.StartSuiteRunRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `suiteDefinitionId` | `path` | `string` | yes |
| `body` | `body` | `SuiteDefinitionsSuiteRunsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuiteDefinitionsSuiteRunsRequest` | `suiteDefinitionsSuiteRunsRequestSchema` | `src/models/suite-definitions-suite-runs-request.ts` |
| `StartSuiteRunResponse` | `startSuiteRunResponseSchema` | `src/models/start-suite-run-response.ts` |
| `ApiIotdeviceadvisorConflictException` | `apiIotdeviceadvisorConflictExceptionSchema` | `src/models/api-iotdeviceadvisor-conflict-exception.ts` |
| `ApiIotdeviceadvisorInternalServerException` | `apiIotdeviceadvisorInternalServerExceptionSchema` | `src/models/api-iotdeviceadvisor-internal-server-exception.ts` |

