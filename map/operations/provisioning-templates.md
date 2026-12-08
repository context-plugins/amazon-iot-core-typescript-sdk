<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProvisioningTemplates — operations

Accessor: `client.provisioningTemplates` · Source: `src/resources/provisioning-templates.ts` · 10 operations · Request and error types: namespace `ProvisioningTemplates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProvisioningClaim

- **Signature**: `createProvisioningClaim(request: ProvisioningTemplates.CreateProvisioningClaimRequest, options?: RequestOptions): ApiPromise<CreateProvisioningClaimResponse, ProvisioningTemplates.CreateProvisioningClaimError>`
- **Wire**: `POST /provisioning-templates/{templateName}/provisioning-claim`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProvisioningClaimResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ProvisioningTemplates.CreateProvisioningClaimError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.CreateProvisioningClaimRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `templateName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateProvisioningClaimResponse` | `createProvisioningClaimResponseSchema` | `src/models/create-provisioning-claim-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createProvisioningTemplate

- **Signature**: `createProvisioningTemplate(request?: ProvisioningTemplates.CreateProvisioningTemplateRequest, options?: RequestOptions): ApiPromise<CreateProvisioningTemplateResponse, ProvisioningTemplates.CreateProvisioningTemplateError>`
- **Wire**: `POST /provisioning-templates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProvisioningTemplateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ProvisioningTemplates.CreateProvisioningTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.CreateProvisioningTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProvisioningTemplatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProvisioningTemplatesRequest` | `provisioningTemplatesRequestSchema` | `src/models/provisioning-templates-request.ts` |
| `CreateProvisioningTemplateResponse` | `createProvisioningTemplateResponseSchema` | `src/models/create-provisioning-template-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createProvisioningTemplateVersion

- **Signature**: `createProvisioningTemplateVersion(request: ProvisioningTemplates.CreateProvisioningTemplateVersionRequest, options?: RequestOptions): ApiPromise<CreateProvisioningTemplateVersionResponse, ProvisioningTemplates.CreateProvisioningTemplateVersionError>`
- **Wire**: `POST /provisioning-templates/{templateName}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProvisioningTemplateVersionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ProvisioningTemplates.CreateProvisioningTemplateVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.CreateProvisioningTemplateVersionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `templateName` | `path` | `string` | yes |
| `setAsDefault` | `query` | `boolean` | no |
| `body` | `body` | `ProvisioningTemplatesVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProvisioningTemplatesVersionsRequest` | `provisioningTemplatesVersionsRequestSchema` | `src/models/provisioning-templates-versions-request.ts` |
| `CreateProvisioningTemplateVersionResponse` | `createProvisioningTemplateVersionResponseSchema` | `src/models/create-provisioning-template-version-response.ts` |
| `ConflictingResourceUpdateException` | `conflictingResourceUpdateExceptionSchema` | `src/models/conflicting-resource-update-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteProvisioningTemplate

- **Signature**: `deleteProvisioningTemplate(request: ProvisioningTemplates.DeleteProvisioningTemplateRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ProvisioningTemplates.DeleteProvisioningTemplateError>`
- **Wire**: `DELETE /provisioning-templates/{templateName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ProvisioningTemplates.DeleteProvisioningTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.DeleteProvisioningTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `templateName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictingResourceUpdateException` | `conflictingResourceUpdateExceptionSchema` | `src/models/conflicting-resource-update-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteProvisioningTemplateVersion

- **Signature**: `deleteProvisioningTemplateVersion(request: ProvisioningTemplates.DeleteProvisioningTemplateVersionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ProvisioningTemplates.DeleteProvisioningTemplateVersionError>`
- **Wire**: `DELETE /provisioning-templates/{templateName}/versions/{versionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ProvisioningTemplates.DeleteProvisioningTemplateVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.DeleteProvisioningTemplateVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `templateName` | `path` | `string` | yes |
| `versionId` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictingResourceUpdateException` | `conflictingResourceUpdateExceptionSchema` | `src/models/conflicting-resource-update-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### describeProvisioningTemplate

- **Signature**: `describeProvisioningTemplate(request: ProvisioningTemplates.DescribeProvisioningTemplateRequest, options?: RequestOptions): ApiPromise<DescribeProvisioningTemplateResponse, ProvisioningTemplates.DescribeProvisioningTemplateError>`
- **Wire**: `GET /provisioning-templates/{templateName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeProvisioningTemplateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ProvisioningTemplates.DescribeProvisioningTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.DescribeProvisioningTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `templateName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeProvisioningTemplateResponse` | `describeProvisioningTemplateResponseSchema` | `src/models/describe-provisioning-template-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### describeProvisioningTemplateVersion

- **Signature**: `describeProvisioningTemplateVersion(request: ProvisioningTemplates.DescribeProvisioningTemplateVersionRequest, options?: RequestOptions): ApiPromise<DescribeProvisioningTemplateVersionResponse, ProvisioningTemplates.DescribeProvisioningTemplateVersionError>`
- **Wire**: `GET /provisioning-templates/{templateName}/versions/{versionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeProvisioningTemplateVersionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ProvisioningTemplates.DescribeProvisioningTemplateVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.DescribeProvisioningTemplateVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `templateName` | `path` | `string` | yes |
| `versionId` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeProvisioningTemplateVersionResponse` | `describeProvisioningTemplateVersionResponseSchema` | `src/models/describe-provisioning-template-version-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listProvisioningTemplateVersions

- **Signature**: `listProvisioningTemplateVersions(request: ProvisioningTemplates.ListProvisioningTemplateVersionsRequest, options?: RequestOptions): ApiPromise<ListProvisioningTemplateVersionsResponse, ProvisioningTemplates.ListProvisioningTemplateVersionsError>`
- **Wire**: `GET /provisioning-templates/{templateName}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProvisioningTemplateVersionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ProvisioningTemplates.ListProvisioningTemplateVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.ListProvisioningTemplateVersionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `templateName` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListProvisioningTemplateVersionsResponse` | `listProvisioningTemplateVersionsResponseSchema` | `src/models/list-provisioning-template-versions-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listProvisioningTemplates

- **Signature**: `listProvisioningTemplates(request?: ProvisioningTemplates.ListProvisioningTemplatesRequest, options?: RequestOptions): ApiPromise<ListProvisioningTemplatesResponse, ProvisioningTemplates.ListProvisioningTemplatesError>`
- **Wire**: `GET /provisioning-templates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProvisioningTemplatesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ProvisioningTemplates.ListProvisioningTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.ListProvisioningTemplatesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListProvisioningTemplatesResponse` | `listProvisioningTemplatesResponseSchema` | `src/models/list-provisioning-templates-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateProvisioningTemplate

- **Signature**: `updateProvisioningTemplate(request: ProvisioningTemplates.UpdateProvisioningTemplateRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ProvisioningTemplates.UpdateProvisioningTemplateError>`
- **Wire**: `PATCH /provisioning-templates/{templateName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ProvisioningTemplates.UpdateProvisioningTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.UpdateProvisioningTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `templateName` | `path` | `string` | yes |
| `body` | `body` | `ProvisioningTemplatesRequestUpdateProvisioningTemplate` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProvisioningTemplatesRequestUpdateProvisioningTemplate` | `provisioningTemplatesRequestUpdateProvisioningTemplateSchema` | `src/models/provisioning-templates-request-update-provisioning-template.ts` |
| `ConflictingResourceUpdateException` | `conflictingResourceUpdateExceptionSchema` | `src/models/conflicting-resource-update-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

