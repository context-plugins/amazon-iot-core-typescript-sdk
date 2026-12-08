<!-- Generated file — do not edit; regenerated with the SDK. -->

# SecurityProfiles — operations

Accessor: `client.securityProfiles` · Source: `src/resources/security-profiles.ts` · 8 operations · Request and error types: namespace `SecurityProfiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachSecurityProfile

- **Signature**: `attachSecurityProfile(request: SecurityProfiles.AttachSecurityProfileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, SecurityProfiles.AttachSecurityProfileError>`
- **Wire**: `PUT /security-profiles/{securityProfileName}/targets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `SecurityProfiles.AttachSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"versionConflictException"` [409] `VersionConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.AttachSecurityProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `securityProfileName` | `path` | `string` | yes |
| `securityProfileTargetArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `VersionConflictException` | `versionConflictExceptionSchema` | `src/models/version-conflict-exception.ts` |

### createSecurityProfile

- **Signature**: `createSecurityProfile(request: SecurityProfiles.CreateSecurityProfileRequest, options?: RequestOptions): ApiPromise<CreateSecurityProfileResponse, SecurityProfiles.CreateSecurityProfileError>`
- **Wire**: `POST /security-profiles/{securityProfileName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSecurityProfileResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `SecurityProfiles.CreateSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.CreateSecurityProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `securityProfileName` | `path` | `string` | yes |
| `body` | `body` | `SecurityProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SecurityProfilesRequest` | `securityProfilesRequestSchema` | `src/models/security-profiles-request.ts` |
| `CreateSecurityProfileResponse` | `createSecurityProfileResponseSchema` | `src/models/create-security-profile-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |

### deleteSecurityProfile

- **Signature**: `deleteSecurityProfile(request: SecurityProfiles.DeleteSecurityProfileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, SecurityProfiles.DeleteSecurityProfileError>`
- **Wire**: `DELETE /security-profiles/{securityProfileName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `SecurityProfiles.DeleteSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"versionConflictException"` [409] `VersionConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.DeleteSecurityProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `securityProfileName` | `path` | `string` | yes |
| `expectedVersion` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `VersionConflictException` | `versionConflictExceptionSchema` | `src/models/version-conflict-exception.ts` |

### describeSecurityProfile

- **Signature**: `describeSecurityProfile(request: SecurityProfiles.DescribeSecurityProfileRequest, options?: RequestOptions): ApiPromise<DescribeSecurityProfileResponse, SecurityProfiles.DescribeSecurityProfileError>`
- **Wire**: `GET /security-profiles/{securityProfileName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeSecurityProfileResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `SecurityProfiles.DescribeSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.DescribeSecurityProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `securityProfileName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeSecurityProfileResponse` | `describeSecurityProfileResponseSchema` | `src/models/describe-security-profile-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### detachSecurityProfile

- **Signature**: `detachSecurityProfile(request: SecurityProfiles.DetachSecurityProfileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, SecurityProfiles.DetachSecurityProfileError>`
- **Wire**: `DELETE /security-profiles/{securityProfileName}/targets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `SecurityProfiles.DetachSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.DetachSecurityProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `securityProfileName` | `path` | `string` | yes |
| `securityProfileTargetArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listSecurityProfiles

- **Signature**: `listSecurityProfiles(request?: SecurityProfiles.ListSecurityProfilesRequest, options?: RequestOptions): ApiPromise<ListSecurityProfilesResponse, SecurityProfiles.ListSecurityProfilesError>`
- **Wire**: `GET /security-profiles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSecurityProfilesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `SecurityProfiles.ListSecurityProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.ListSecurityProfilesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `dimensionName` | `query` | `string` | no |
| `metricName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSecurityProfilesResponse` | `listSecurityProfilesResponseSchema` | `src/models/list-security-profiles-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listTargetsForSecurityProfile

- **Signature**: `listTargetsForSecurityProfile(request: SecurityProfiles.ListTargetsForSecurityProfileRequest, options?: RequestOptions): ApiPromise<ListTargetsForSecurityProfileResponse, SecurityProfiles.ListTargetsForSecurityProfileError>`
- **Wire**: `GET /security-profiles/{securityProfileName}/targets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTargetsForSecurityProfileResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `SecurityProfiles.ListTargetsForSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.ListTargetsForSecurityProfileRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `securityProfileName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTargetsForSecurityProfileResponse` | `listTargetsForSecurityProfileResponseSchema` | `src/models/list-targets-for-security-profile-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateSecurityProfile

- **Signature**: `updateSecurityProfile(request: SecurityProfiles.UpdateSecurityProfileRequest, options?: RequestOptions): ApiPromise<UpdateSecurityProfileResponse, SecurityProfiles.UpdateSecurityProfileError>`
- **Wire**: `PATCH /security-profiles/{securityProfileName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSecurityProfileResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `SecurityProfiles.UpdateSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"versionConflictException"` [409] `VersionConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.UpdateSecurityProfileRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `securityProfileName` | `path` | `string` | yes |
| `expectedVersion` | `query` | `number` | no |
| `body` | `body` | `SecurityProfilesRequestUpdateSecurityProfile` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SecurityProfilesRequestUpdateSecurityProfile` | `securityProfilesRequestUpdateSecurityProfileSchema` | `src/models/security-profiles-request-update-security-profile.ts` |
| `UpdateSecurityProfileResponse` | `updateSecurityProfileResponseSchema` | `src/models/update-security-profile-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `VersionConflictException` | `versionConflictExceptionSchema` | `src/models/version-conflict-exception.ts` |

