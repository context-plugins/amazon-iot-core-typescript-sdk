<!-- Generated file — do not edit; regenerated with the SDK. -->

# BillingGroups — operations

Accessor: `client.billingGroups` · Source: `src/resources/billing-groups.ts` · 8 operations · Request and error types: namespace `BillingGroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addThingToBillingGroup

- **Signature**: `addThingToBillingGroup(request?: BillingGroups.AddThingToBillingGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, BillingGroups.AddThingToBillingGroupError>`
- **Wire**: `PUT /billing-groups/addThingToBillingGroup`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `BillingGroups.AddThingToBillingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillingGroups.AddThingToBillingGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BillingGroupsAddThingToBillingGroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BillingGroupsAddThingToBillingGroupRequest` | `billingGroupsAddThingToBillingGroupRequestSchema` | `src/models/billing-groups-add-thing-to-billing-group-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### createBillingGroup

- **Signature**: `createBillingGroup(request: BillingGroups.CreateBillingGroupRequest, options?: RequestOptions): ApiPromise<CreateBillingGroupResponse, BillingGroups.CreateBillingGroupError>`
- **Wire**: `POST /billing-groups/{billingGroupName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateBillingGroupResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `BillingGroups.CreateBillingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillingGroups.CreateBillingGroupRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `billingGroupName` | `path` | `string` | yes |
| `body` | `body` | `BillingGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BillingGroupsRequest` | `billingGroupsRequestSchema` | `src/models/billing-groups-request.ts` |
| `CreateBillingGroupResponse` | `createBillingGroupResponseSchema` | `src/models/create-billing-group-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |

### deleteBillingGroup

- **Signature**: `deleteBillingGroup(request: BillingGroups.DeleteBillingGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, BillingGroups.DeleteBillingGroupError>`
- **Wire**: `DELETE /billing-groups/{billingGroupName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `BillingGroups.DeleteBillingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"versionConflictException"` [409] `VersionConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillingGroups.DeleteBillingGroupRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `billingGroupName` | `path` | `string` | yes |
| `expectedVersion` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `VersionConflictException` | `versionConflictExceptionSchema` | `src/models/version-conflict-exception.ts` |

### describeBillingGroup

- **Signature**: `describeBillingGroup(request: BillingGroups.DescribeBillingGroupRequest, options?: RequestOptions): ApiPromise<DescribeBillingGroupResponse, BillingGroups.DescribeBillingGroupError>`
- **Wire**: `GET /billing-groups/{billingGroupName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeBillingGroupResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `BillingGroups.DescribeBillingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillingGroups.DescribeBillingGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `billingGroupName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeBillingGroupResponse` | `describeBillingGroupResponseSchema` | `src/models/describe-billing-group-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listBillingGroups

- **Signature**: `listBillingGroups(request?: BillingGroups.ListBillingGroupsRequest, options?: RequestOptions): ApiPromise<ListBillingGroupsResponse, BillingGroups.ListBillingGroupsError>`
- **Wire**: `GET /billing-groups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBillingGroupsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `BillingGroups.ListBillingGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillingGroups.ListBillingGroupsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `namePrefixFilter` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBillingGroupsResponse` | `listBillingGroupsResponseSchema` | `src/models/list-billing-groups-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listThingsInBillingGroup

- **Signature**: `listThingsInBillingGroup(request: BillingGroups.ListThingsInBillingGroupRequest, options?: RequestOptions): ApiPromise<ListThingsInBillingGroupResponse, BillingGroups.ListThingsInBillingGroupError>`
- **Wire**: `GET /billing-groups/{billingGroupName}/things`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingsInBillingGroupResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `BillingGroups.ListThingsInBillingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillingGroups.ListThingsInBillingGroupRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `billingGroupName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThingsInBillingGroupResponse` | `listThingsInBillingGroupResponseSchema` | `src/models/list-things-in-billing-group-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### removeThingFromBillingGroup

- **Signature**: `removeThingFromBillingGroup(request?: BillingGroups.RemoveThingFromBillingGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, BillingGroups.RemoveThingFromBillingGroupError>`
- **Wire**: `PUT /billing-groups/removeThingFromBillingGroup`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `BillingGroups.RemoveThingFromBillingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillingGroups.RemoveThingFromBillingGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BillingGroupsRemoveThingFromBillingGroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BillingGroupsRemoveThingFromBillingGroupRequest` | `billingGroupsRemoveThingFromBillingGroupRequestSchema` | `src/models/billing-groups-remove-thing-from-billing-group-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateBillingGroup

- **Signature**: `updateBillingGroup(request: BillingGroups.UpdateBillingGroupRequest, options?: RequestOptions): ApiPromise<UpdateBillingGroupResponse, BillingGroups.UpdateBillingGroupError>`
- **Wire**: `PATCH /billing-groups/{billingGroupName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateBillingGroupResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `BillingGroups.UpdateBillingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"versionConflictException"` [409] `VersionConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillingGroups.UpdateBillingGroupRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `billingGroupName` | `path` | `string` | yes |
| `body` | `body` | `BillingGroupsRequestUpdateBillingGroup` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BillingGroupsRequestUpdateBillingGroup` | `billingGroupsRequestUpdateBillingGroupSchema` | `src/models/billing-groups-request-update-billing-group.ts` |
| `UpdateBillingGroupResponse` | `updateBillingGroupResponseSchema` | `src/models/update-billing-group-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `VersionConflictException` | `versionConflictExceptionSchema` | `src/models/version-conflict-exception.ts` |

