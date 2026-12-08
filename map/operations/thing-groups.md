<!-- Generated file — do not edit; regenerated with the SDK. -->

# ThingGroups — operations

Accessor: `client.thingGroups` · Source: `src/resources/thing-groups.ts` · 10 operations · Request and error types: namespace `ThingGroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addThingToThingGroup

- **Signature**: `addThingToThingGroup(request?: ThingGroups.AddThingToThingGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ThingGroups.AddThingToThingGroupError>`
- **Wire**: `PUT /thing-groups/addThingToThingGroup`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingGroups.AddThingToThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.AddThingToThingGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ThingGroupsAddThingToThingGroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingGroupsAddThingToThingGroupRequest` | `thingGroupsAddThingToThingGroupRequestSchema` | `src/models/thing-groups-add-thing-to-thing-group-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### createThingGroup

- **Signature**: `createThingGroup(request: ThingGroups.CreateThingGroupRequest, options?: RequestOptions): ApiPromise<CreateThingGroupResponse, ThingGroups.CreateThingGroupError>`
- **Wire**: `POST /thing-groups/{thingGroupName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateThingGroupResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingGroups.CreateThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.CreateThingGroupRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingGroupName` | `path` | `string` | yes |
| `body` | `body` | `ThingGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingGroupsRequest` | `thingGroupsRequestSchema` | `src/models/thing-groups-request.ts` |
| `CreateThingGroupResponse` | `createThingGroupResponseSchema` | `src/models/create-thing-group-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |

### deleteThingGroup

- **Signature**: `deleteThingGroup(request: ThingGroups.DeleteThingGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ThingGroups.DeleteThingGroupError>`
- **Wire**: `DELETE /thing-groups/{thingGroupName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingGroups.DeleteThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"versionConflictException"` [409] `VersionConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.DeleteThingGroupRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingGroupName` | `path` | `string` | yes |
| `expectedVersion` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `VersionConflictException` | `versionConflictExceptionSchema` | `src/models/version-conflict-exception.ts` |

### describeThingGroup

- **Signature**: `describeThingGroup(request: ThingGroups.DescribeThingGroupRequest, options?: RequestOptions): ApiPromise<DescribeThingGroupResponse, ThingGroups.DescribeThingGroupError>`
- **Wire**: `GET /thing-groups/{thingGroupName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeThingGroupResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingGroups.DescribeThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.DescribeThingGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingGroupName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeThingGroupResponse` | `describeThingGroupResponseSchema` | `src/models/describe-thing-group-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listThingGroups

- **Signature**: `listThingGroups(request?: ThingGroups.ListThingGroupsRequest, options?: RequestOptions): ApiPromise<ListThingGroupsResponse, ThingGroups.ListThingGroupsError>`
- **Wire**: `GET /thing-groups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingGroupsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingGroups.ListThingGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.ListThingGroupsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `parentGroup` | `query` | `string` | no |
| `namePrefixFilter` | `query` | `string` | no |
| `recursive` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThingGroupsResponse` | `listThingGroupsResponseSchema` | `src/models/list-thing-groups-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listThingGroupsForThing

- **Signature**: `listThingGroupsForThing(request: ThingGroups.ListThingGroupsForThingRequest, options?: RequestOptions): ApiPromise<ListThingGroupsForThingResponse, ThingGroups.ListThingGroupsForThingError>`
- **Wire**: `GET /things/{thingName}/thing-groups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingGroupsForThingResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingGroups.ListThingGroupsForThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.ListThingGroupsForThingRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThingGroupsForThingResponse` | `listThingGroupsForThingResponseSchema` | `src/models/list-thing-groups-for-thing-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listThingsInThingGroup

- **Signature**: `listThingsInThingGroup(request: ThingGroups.ListThingsInThingGroupRequest, options?: RequestOptions): ApiPromise<ListThingsInThingGroupResponse, ThingGroups.ListThingsInThingGroupError>`
- **Wire**: `GET /thing-groups/{thingGroupName}/things`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingsInThingGroupResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingGroups.ListThingsInThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.ListThingsInThingGroupRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingGroupName` | `path` | `string` | yes |
| `recursive` | `query` | `boolean` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThingsInThingGroupResponse` | `listThingsInThingGroupResponseSchema` | `src/models/list-things-in-thing-group-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### removeThingFromThingGroup

- **Signature**: `removeThingFromThingGroup(request?: ThingGroups.RemoveThingFromThingGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ThingGroups.RemoveThingFromThingGroupError>`
- **Wire**: `PUT /thing-groups/removeThingFromThingGroup`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingGroups.RemoveThingFromThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.RemoveThingFromThingGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ThingGroupsRemoveThingFromThingGroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingGroupsRemoveThingFromThingGroupRequest` | `thingGroupsRemoveThingFromThingGroupRequestSchema` | `src/models/thing-groups-remove-thing-from-thing-group-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateThingGroup

- **Signature**: `updateThingGroup(request: ThingGroups.UpdateThingGroupRequest, options?: RequestOptions): ApiPromise<UpdateThingGroupResponse, ThingGroups.UpdateThingGroupError>`
- **Wire**: `PATCH /thing-groups/{thingGroupName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateThingGroupResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingGroups.UpdateThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"versionConflictException"` [409] `VersionConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.UpdateThingGroupRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingGroupName` | `path` | `string` | yes |
| `body` | `body` | `ThingGroupsRequestUpdateThingGroup` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingGroupsRequestUpdateThingGroup` | `thingGroupsRequestUpdateThingGroupSchema` | `src/models/thing-groups-request-update-thing-group.ts` |
| `UpdateThingGroupResponse` | `updateThingGroupResponseSchema` | `src/models/update-thing-group-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `VersionConflictException` | `versionConflictExceptionSchema` | `src/models/version-conflict-exception.ts` |

### updateThingGroupsForThing

- **Signature**: `updateThingGroupsForThing(request?: ThingGroups.UpdateThingGroupsForThingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ThingGroups.UpdateThingGroupsForThingError>`
- **Wire**: `PUT /thing-groups/updateThingGroupsForThing`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ThingGroups.UpdateThingGroupsForThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.UpdateThingGroupsForThingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ThingGroupsUpdateThingGroupsForThingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingGroupsUpdateThingGroupsForThingRequest` | `thingGroupsUpdateThingGroupsForThingRequestSchema` | `src/models/thing-groups-update-thing-groups-for-thing-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

