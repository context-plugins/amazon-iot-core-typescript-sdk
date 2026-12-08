<!-- Generated file — do not edit; regenerated with the SDK. -->

# Suitedefinitions — operations

Accessor: `client.suitedefinitions` · Source: `src/resources/suitedefinitions.ts` · 5 operations · Request and error types: namespace `Suitedefinitions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSuiteDefinition

- **Server**: `quinary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSuiteDefinition(request?: Suitedefinitions.CreateSuiteDefinitionRequest, options?: RequestOptions): ApiPromise<CreateSuiteDefinitionResponse, Suitedefinitions.CreateSuiteDefinitionError>`
- **Wire**: `POST /suiteDefinitions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSuiteDefinitionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Suitedefinitions.CreateSuiteDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotdeviceadvisorInternalServerException"` [500] `ApiIotdeviceadvisorInternalServerException` · `"apiIotdeviceadvisorValidationException"` [400] `ApiIotdeviceadvisorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Suitedefinitions.CreateSuiteDefinitionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SuiteDefinitionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuiteDefinitionsRequest` | `suiteDefinitionsRequestSchema` | `src/models/suite-definitions-request.ts` |
| `CreateSuiteDefinitionResponse` | `createSuiteDefinitionResponseSchema` | `src/models/create-suite-definition-response.ts` |
| `ApiIotdeviceadvisorInternalServerException` | `apiIotdeviceadvisorInternalServerExceptionSchema` | `src/models/api-iotdeviceadvisor-internal-server-exception.ts` |
| `ApiIotdeviceadvisorValidationException` | `apiIotdeviceadvisorValidationExceptionSchema` | `src/models/api-iotdeviceadvisor-validation-exception.ts` |

### deleteSuiteDefinition

- **Server**: `quinary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteSuiteDefinition(request: Suitedefinitions.DeleteSuiteDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Suitedefinitions.DeleteSuiteDefinitionError>`
- **Wire**: `DELETE /suiteDefinitions/{suiteDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Suitedefinitions.DeleteSuiteDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotdeviceadvisorInternalServerException"` [500] `ApiIotdeviceadvisorInternalServerException` · `"apiIotdeviceadvisorValidationException"` [400] `ApiIotdeviceadvisorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Suitedefinitions.DeleteSuiteDefinitionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `suiteDefinitionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiIotdeviceadvisorInternalServerException` | `apiIotdeviceadvisorInternalServerExceptionSchema` | `src/models/api-iotdeviceadvisor-internal-server-exception.ts` |
| `ApiIotdeviceadvisorValidationException` | `apiIotdeviceadvisorValidationExceptionSchema` | `src/models/api-iotdeviceadvisor-validation-exception.ts` |

### getSuiteDefinition

- **Server**: `quinary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSuiteDefinition(request: Suitedefinitions.GetSuiteDefinitionRequest, options?: RequestOptions): ApiPromise<GetSuiteDefinitionResponse, Suitedefinitions.GetSuiteDefinitionError>`
- **Wire**: `GET /suiteDefinitions/{suiteDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSuiteDefinitionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Suitedefinitions.GetSuiteDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotdeviceadvisorInternalServerException"` [500] `ApiIotdeviceadvisorInternalServerException` · `"apiIotdeviceadvisorResourceNotFoundException"` [404] `ApiIotdeviceadvisorResourceNotFoundException` · `"apiIotdeviceadvisorValidationException"` [400] `ApiIotdeviceadvisorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Suitedefinitions.GetSuiteDefinitionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `suiteDefinitionId` | `path` | `string` | yes |
| `suiteDefinitionVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSuiteDefinitionResponse` | `getSuiteDefinitionResponseSchema` | `src/models/get-suite-definition-response.ts` |
| `ApiIotdeviceadvisorInternalServerException` | `apiIotdeviceadvisorInternalServerExceptionSchema` | `src/models/api-iotdeviceadvisor-internal-server-exception.ts` |
| `ApiIotdeviceadvisorResourceNotFoundException` | `apiIotdeviceadvisorResourceNotFoundExceptionSchema` | `src/models/api-iotdeviceadvisor-resource-not-found-exception.ts` |
| `ApiIotdeviceadvisorValidationException` | `apiIotdeviceadvisorValidationExceptionSchema` | `src/models/api-iotdeviceadvisor-validation-exception.ts` |

### listSuiteDefinitions

- **Server**: `quinary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSuiteDefinitions(request?: Suitedefinitions.ListSuiteDefinitionsRequest, options?: RequestOptions): ApiPromise<ListSuiteDefinitionsResponse, Suitedefinitions.ListSuiteDefinitionsError>`
- **Wire**: `GET /suiteDefinitions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSuiteDefinitionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Suitedefinitions.ListSuiteDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotdeviceadvisorInternalServerException"` [500] `ApiIotdeviceadvisorInternalServerException` · `"apiIotdeviceadvisorValidationException"` [400] `ApiIotdeviceadvisorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Suitedefinitions.ListSuiteDefinitionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSuiteDefinitionsResponse` | `listSuiteDefinitionsResponseSchema` | `src/models/list-suite-definitions-response.ts` |
| `ApiIotdeviceadvisorInternalServerException` | `apiIotdeviceadvisorInternalServerExceptionSchema` | `src/models/api-iotdeviceadvisor-internal-server-exception.ts` |
| `ApiIotdeviceadvisorValidationException` | `apiIotdeviceadvisorValidationExceptionSchema` | `src/models/api-iotdeviceadvisor-validation-exception.ts` |

### updateSuiteDefinition

- **Server**: `quinary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateSuiteDefinition(request: Suitedefinitions.UpdateSuiteDefinitionRequest, options?: RequestOptions): ApiPromise<UpdateSuiteDefinitionResponse, Suitedefinitions.UpdateSuiteDefinitionError>`
- **Wire**: `PATCH /suiteDefinitions/{suiteDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSuiteDefinitionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Suitedefinitions.UpdateSuiteDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotdeviceadvisorInternalServerException"` [500] `ApiIotdeviceadvisorInternalServerException` · `"apiIotdeviceadvisorValidationException"` [400] `ApiIotdeviceadvisorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Suitedefinitions.UpdateSuiteDefinitionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `suiteDefinitionId` | `path` | `string` | yes |
| `body` | `body` | `SuiteDefinitionsRequestUpdateSuiteDefinition` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuiteDefinitionsRequestUpdateSuiteDefinition` | `suiteDefinitionsRequestUpdateSuiteDefinitionSchema` | `src/models/suite-definitions-request-update-suite-definition.ts` |
| `UpdateSuiteDefinitionResponse` | `updateSuiteDefinitionResponseSchema` | `src/models/update-suite-definition-response.ts` |
| `ApiIotdeviceadvisorInternalServerException` | `apiIotdeviceadvisorInternalServerExceptionSchema` | `src/models/api-iotdeviceadvisor-internal-server-exception.ts` |
| `ApiIotdeviceadvisorValidationException` | `apiIotdeviceadvisorValidationExceptionSchema` | `src/models/api-iotdeviceadvisor-validation-exception.ts` |

