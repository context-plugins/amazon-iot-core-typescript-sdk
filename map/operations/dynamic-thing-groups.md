<!-- Generated file — do not edit; regenerated with the SDK. -->

# DynamicThingGroups — operations

Accessor: `client.dynamicThingGroups` · Source: `src/resources/dynamic-thing-groups.ts` · 3 operations · Request and error types: namespace `DynamicThingGroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDynamicThingGroup

- **Signature**: `createDynamicThingGroup(request: DynamicThingGroups.CreateDynamicThingGroupRequest, options?: RequestOptions): ApiPromise<CreateDynamicThingGroupResponse, DynamicThingGroups.CreateDynamicThingGroupError>`
- **Wire**: `POST /dynamic-thing-groups/{thingGroupName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDynamicThingGroupResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `DynamicThingGroups.CreateDynamicThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidQueryException"` [400] `InvalidQueryException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DynamicThingGroups.CreateDynamicThingGroupRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingGroupName` | `path` | `string` | yes |
| `body` | `body` | `DynamicThingGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DynamicThingGroupsRequest` | `dynamicThingGroupsRequestSchema` | `src/models/dynamic-thing-groups-request.ts` |
| `CreateDynamicThingGroupResponse` | `createDynamicThingGroupResponseSchema` | `src/models/create-dynamic-thing-group-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidQueryException` | `invalidQueryExceptionSchema` | `src/models/invalid-query-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteDynamicThingGroup

- **Signature**: `deleteDynamicThingGroup(request: DynamicThingGroups.DeleteDynamicThingGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, DynamicThingGroups.DeleteDynamicThingGroupError>`
- **Wire**: `DELETE /dynamic-thing-groups/{thingGroupName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `DynamicThingGroups.DeleteDynamicThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"versionConflictException"` [409] `VersionConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DynamicThingGroups.DeleteDynamicThingGroupRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingGroupName` | `path` | `string` | yes |
| `expectedVersion` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `VersionConflictException` | `versionConflictExceptionSchema` | `src/models/version-conflict-exception.ts` |

### updateDynamicThingGroup

- **Signature**: `updateDynamicThingGroup(request: DynamicThingGroups.UpdateDynamicThingGroupRequest, options?: RequestOptions): ApiPromise<UpdateDynamicThingGroupResponse, DynamicThingGroups.UpdateDynamicThingGroupError>`
- **Wire**: `PATCH /dynamic-thing-groups/{thingGroupName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDynamicThingGroupResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `DynamicThingGroups.UpdateDynamicThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidQueryException"` [400] `InvalidQueryException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"versionConflictException"` [409] `VersionConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DynamicThingGroups.UpdateDynamicThingGroupRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingGroupName` | `path` | `string` | yes |
| `body` | `body` | `DynamicThingGroupsRequestUpdateDynamicThingGroup` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DynamicThingGroupsRequestUpdateDynamicThingGroup` | `dynamicThingGroupsRequestUpdateDynamicThingGroupSchema` | `src/models/dynamic-thing-groups-request-update-dynamic-thing-group.ts` |
| `UpdateDynamicThingGroupResponse` | `updateDynamicThingGroupResponseSchema` | `src/models/update-dynamic-thing-group-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidQueryException` | `invalidQueryExceptionSchema` | `src/models/invalid-query-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `VersionConflictException` | `versionConflictExceptionSchema` | `src/models/version-conflict-exception.ts` |

