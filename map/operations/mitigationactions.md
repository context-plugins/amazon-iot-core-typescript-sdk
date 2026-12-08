<!-- Generated file — do not edit; regenerated with the SDK. -->

# Mitigationactions — operations

Accessor: `client.mitigationactions` · Source: `src/resources/mitigationactions.ts` · 5 operations · Request and error types: namespace `Mitigationactions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMitigationAction

- **Signature**: `createMitigationAction(request: Mitigationactions.CreateMitigationActionRequest, options?: RequestOptions): ApiPromise<CreateMitigationActionResponse, Mitigationactions.CreateMitigationActionError>`
- **Wire**: `POST /mitigationactions/actions/{actionName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMitigationActionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Mitigationactions.CreateMitigationActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mitigationactions.CreateMitigationActionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `actionName` | `path` | `string` | yes |
| `body` | `body` | `MitigationactionsActionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MitigationactionsActionsRequest` | `mitigationactionsActionsRequestSchema` | `src/models/mitigationactions-actions-request.ts` |
| `CreateMitigationActionResponse` | `createMitigationActionResponseSchema` | `src/models/create-mitigation-action-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |

### deleteMitigationAction

- **Signature**: `deleteMitigationAction(request: Mitigationactions.DeleteMitigationActionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Mitigationactions.DeleteMitigationActionError>`
- **Wire**: `DELETE /mitigationactions/actions/{actionName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Mitigationactions.DeleteMitigationActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mitigationactions.DeleteMitigationActionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `actionName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### describeMitigationAction

- **Signature**: `describeMitigationAction(request: Mitigationactions.DescribeMitigationActionRequest, options?: RequestOptions): ApiPromise<DescribeMitigationActionResponse, Mitigationactions.DescribeMitigationActionError>`
- **Wire**: `GET /mitigationactions/actions/{actionName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeMitigationActionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Mitigationactions.DescribeMitigationActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mitigationactions.DescribeMitigationActionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `actionName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeMitigationActionResponse` | `describeMitigationActionResponseSchema` | `src/models/describe-mitigation-action-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listMitigationActions

- **Signature**: `listMitigationActions(request?: Mitigationactions.ListMitigationActionsRequest, options?: RequestOptions): ApiPromise<ListMitigationActionsResponse, Mitigationactions.ListMitigationActionsError>`
- **Wire**: `GET /mitigationactions/actions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMitigationActionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Mitigationactions.ListMitigationActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mitigationactions.ListMitigationActionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `actionType` | `query` | `ActionTypeListMitigationActions` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionTypeListMitigationActions` | `actionTypeListMitigationActionsSchema` | `src/models/action-type-list-mitigation-actions.ts` |
| `ListMitigationActionsResponse` | `listMitigationActionsResponseSchema` | `src/models/list-mitigation-actions-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |

### updateMitigationAction

- **Signature**: `updateMitigationAction(request: Mitigationactions.UpdateMitigationActionRequest, options?: RequestOptions): ApiPromise<UpdateMitigationActionResponse, Mitigationactions.UpdateMitigationActionError>`
- **Wire**: `PATCH /mitigationactions/actions/{actionName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateMitigationActionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Mitigationactions.UpdateMitigationActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mitigationactions.UpdateMitigationActionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `actionName` | `path` | `string` | yes |
| `body` | `body` | `MitigationactionsActionsRequestUpdateMitigationAction` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MitigationactionsActionsRequestUpdateMitigationAction` | `mitigationactionsActionsRequestUpdateMitigationActionSchema` | `src/models/mitigationactions-actions-request-update-mitigation-action.ts` |
| `UpdateMitigationActionResponse` | `updateMitigationActionResponseSchema` | `src/models/update-mitigation-action-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

