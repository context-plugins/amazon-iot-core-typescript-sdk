<!-- Generated file — do not edit; regenerated with the SDK. -->

# Versions — operations

Accessor: `client.versions` · Source: `src/resources/versions.ts` · 14 operations · Request and error types: namespace `Versions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPackageVersion

- **Signature**: `createPackageVersion(request: Versions.CreatePackageVersionRequest, options?: RequestOptions): ApiPromise<CreatePackageVersionResponse, Versions.CreatePackageVersionError>`
- **Wire**: `PUT /packages/{packageName}/versions/{versionName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePackageVersionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Versions.CreatePackageVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreatePackageVersionRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `packageName` | `path` | `string` | yes |
| `versionName` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |
| `body` | `body` | `PackagesVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PackagesVersionsRequest` | `packagesVersionsRequestSchema` | `src/models/packages-versions-request.ts` |
| `CreatePackageVersionResponse` | `createPackageVersionResponseSchema` | `src/models/create-package-version-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createPolicyVersion2

- **Signature**: `createPolicyVersion2(request: Versions.CreatePolicyVersion2Request, options?: RequestOptions): ApiPromise<CreatePolicyVersionResponse, Versions.CreatePolicyVersion2Error>`
- **Wire**: `POST /policies/{policyName}/version`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePolicyVersionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Versions.CreatePolicyVersion2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"versionsLimitExceededException"` [409] `VersionsLimitExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreatePolicyVersion2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |
| `setAsDefault` | `query` | `boolean` | no |
| `body` | `body` | `PoliciesVersionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PoliciesVersionRequest` | `policiesVersionRequestSchema` | `src/models/policies-version-request.ts` |
| `CreatePolicyVersionResponse` | `createPolicyVersionResponseSchema` | `src/models/create-policy-version-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `VersionsLimitExceededException` | `versionsLimitExceededExceptionSchema` | `src/models/versions-limit-exceeded-exception.ts` |

### createProvisioningTemplateVersion2

- **Signature**: `createProvisioningTemplateVersion2(request: Versions.CreateProvisioningTemplateVersion2Request, options?: RequestOptions): ApiPromise<CreateProvisioningTemplateVersionResponse, Versions.CreateProvisioningTemplateVersion2Error>`
- **Wire**: `POST /provisioning-templates/{templateName}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProvisioningTemplateVersionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Versions.CreateProvisioningTemplateVersion2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreateProvisioningTemplateVersion2Request` (3):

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

### deletePackageVersion

- **Signature**: `deletePackageVersion(request: Versions.DeletePackageVersionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Versions.DeletePackageVersionError>`
- **Wire**: `DELETE /packages/{packageName}/versions/{versionName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Versions.DeletePackageVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.DeletePackageVersionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `packageName` | `path` | `string` | yes |
| `versionName` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deletePolicyVersion2

- **Signature**: `deletePolicyVersion2(request: Versions.DeletePolicyVersion2Request, options?: RequestOptions): ApiPromise<string, Versions.DeletePolicyVersion2Error>`
- **Wire**: `DELETE /policies/{policyName}/version/{policyVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Versions.DeletePolicyVersion2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"deleteConflictException"` [409] `DeleteConflictException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.DeletePolicyVersion2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |
| `policyVersionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteConflictException` | `deleteConflictExceptionSchema` | `src/models/delete-conflict-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteProvisioningTemplateVersion2

- **Signature**: `deleteProvisioningTemplateVersion2(request: Versions.DeleteProvisioningTemplateVersion2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Versions.DeleteProvisioningTemplateVersion2Error>`
- **Wire**: `DELETE /provisioning-templates/{templateName}/versions/{versionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Versions.DeleteProvisioningTemplateVersion2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.DeleteProvisioningTemplateVersion2Request` (2):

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

### describeProvisioningTemplateVersion2

- **Signature**: `describeProvisioningTemplateVersion2(request: Versions.DescribeProvisioningTemplateVersion2Request, options?: RequestOptions): ApiPromise<DescribeProvisioningTemplateVersionResponse, Versions.DescribeProvisioningTemplateVersion2Error>`
- **Wire**: `GET /provisioning-templates/{templateName}/versions/{versionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeProvisioningTemplateVersionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Versions.DescribeProvisioningTemplateVersion2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.DescribeProvisioningTemplateVersion2Request` (2):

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

### getPackageVersion

- **Signature**: `getPackageVersion(request: Versions.GetPackageVersionRequest, options?: RequestOptions): ApiPromise<GetPackageVersionResponse, Versions.GetPackageVersionError>`
- **Wire**: `GET /packages/{packageName}/versions/{versionName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPackageVersionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Versions.GetPackageVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.GetPackageVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `packageName` | `path` | `string` | yes |
| `versionName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPackageVersionResponse` | `getPackageVersionResponseSchema` | `src/models/get-package-version-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getPolicyVersion2

- **Signature**: `getPolicyVersion2(request: Versions.GetPolicyVersion2Request, options?: RequestOptions): ApiPromise<GetPolicyVersionResponse, Versions.GetPolicyVersion2Error>`
- **Wire**: `GET /policies/{policyName}/version/{policyVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPolicyVersionResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Versions.GetPolicyVersion2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.GetPolicyVersion2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |
| `policyVersionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPolicyVersionResponse` | `getPolicyVersionResponseSchema` | `src/models/get-policy-version-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listPackageVersions

- **Signature**: `listPackageVersions(request: Versions.ListPackageVersionsRequest, options?: RequestOptions): ApiPromise<ListPackageVersionsResponse, Versions.ListPackageVersionsError>`
- **Wire**: `GET /packages/{packageName}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPackageVersionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Versions.ListPackageVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListPackageVersionsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `packageName` | `path` | `string` | yes |
| `status` | `query` | `StatusListPackageVersions` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListPackageVersions` | `statusListPackageVersionsSchema` | `src/models/status-list-package-versions.ts` |
| `ListPackageVersionsResponse` | `listPackageVersionsResponseSchema` | `src/models/list-package-versions-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listPolicyVersions2

- **Signature**: `listPolicyVersions2(request: Versions.ListPolicyVersions2Request, options?: RequestOptions): ApiPromise<ListPolicyVersionsResponse, Versions.ListPolicyVersions2Error>`
- **Wire**: `GET /policies/{policyName}/version`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPolicyVersionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Versions.ListPolicyVersions2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListPolicyVersions2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPolicyVersionsResponse` | `listPolicyVersionsResponseSchema` | `src/models/list-policy-versions-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listProvisioningTemplateVersions2

- **Signature**: `listProvisioningTemplateVersions2(request: Versions.ListProvisioningTemplateVersions2Request, options?: RequestOptions): ApiPromise<ListProvisioningTemplateVersionsResponse, Versions.ListProvisioningTemplateVersions2Error>`
- **Wire**: `GET /provisioning-templates/{templateName}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProvisioningTemplateVersionsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Versions.ListProvisioningTemplateVersions2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListProvisioningTemplateVersions2Request` (3):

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

### setDefaultPolicyVersion2

- **Signature**: `setDefaultPolicyVersion2(request: Versions.SetDefaultPolicyVersion2Request, options?: RequestOptions): ApiPromise<string, Versions.SetDefaultPolicyVersion2Error>`
- **Wire**: `PATCH /policies/{policyName}/version/{policyVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Versions.SetDefaultPolicyVersion2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.SetDefaultPolicyVersion2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyName` | `path` | `string` | yes |
| `policyVersionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updatePackageVersion

- **Signature**: `updatePackageVersion(request: Versions.UpdatePackageVersionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Versions.UpdatePackageVersionError>`
- **Wire**: `PATCH /packages/{packageName}/versions/{versionName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Versions.UpdatePackageVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.UpdatePackageVersionRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `packageName` | `path` | `string` | yes |
| `versionName` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |
| `body` | `body` | `PackagesVersionsRequestUpdatePackageVersion` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PackagesVersionsRequestUpdatePackageVersion` | `packagesVersionsRequestUpdatePackageVersionSchema` | `src/models/packages-versions-request-update-package-version.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

