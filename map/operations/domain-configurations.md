<!-- Generated file — do not edit; regenerated with the SDK. -->

# DomainConfigurations — operations

Accessor: `client.domainConfigurations` · Source: `src/resources/domain-configurations.ts` · 5 operations · Request and error types: namespace `DomainConfigurations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDomainConfiguration

- **Signature**: `createDomainConfiguration(request: DomainConfigurations.CreateDomainConfigurationRequest, options?: RequestOptions): ApiPromise<CreateDomainConfigurationResponse, DomainConfigurations.CreateDomainConfigurationError>`
- **Wire**: `POST /domainConfigurations/{domainConfigurationName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDomainConfigurationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `DomainConfigurations.CreateDomainConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"certificateValidationException"` [400] `CertificateValidationException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainConfigurations.CreateDomainConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainConfigurationName` | `path` | `string` | yes |
| `body` | `body` | `DomainConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainConfigurationsRequest` | `domainConfigurationsRequestSchema` | `src/models/domain-configurations-request.ts` |
| `CreateDomainConfigurationResponse` | `createDomainConfigurationResponseSchema` | `src/models/create-domain-configuration-response.ts` |
| `CertificateValidationException` | `certificateValidationExceptionSchema` | `src/models/certificate-validation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteDomainConfiguration

- **Signature**: `deleteDomainConfiguration(request: DomainConfigurations.DeleteDomainConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, DomainConfigurations.DeleteDomainConfigurationError>`
- **Wire**: `DELETE /domainConfigurations/{domainConfigurationName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `DomainConfigurations.DeleteDomainConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainConfigurations.DeleteDomainConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainConfigurationName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### describeDomainConfiguration

- **Signature**: `describeDomainConfiguration(request: DomainConfigurations.DescribeDomainConfigurationRequest, options?: RequestOptions): ApiPromise<DescribeDomainConfigurationResponse, DomainConfigurations.DescribeDomainConfigurationError>`
- **Wire**: `GET /domainConfigurations/{domainConfigurationName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDomainConfigurationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `DomainConfigurations.DescribeDomainConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainConfigurations.DescribeDomainConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainConfigurationName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDomainConfigurationResponse` | `describeDomainConfigurationResponseSchema` | `src/models/describe-domain-configuration-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listDomainConfigurations

- **Signature**: `listDomainConfigurations(request?: DomainConfigurations.ListDomainConfigurationsRequest, options?: RequestOptions): ApiPromise<ListDomainConfigurationsResponse, DomainConfigurations.ListDomainConfigurationsError>`
- **Wire**: `GET /domainConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDomainConfigurationsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `DomainConfigurations.ListDomainConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainConfigurations.ListDomainConfigurationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `marker` | `query` | `string` | no |
| `pageSize` | `query` | `number` | no |
| `serviceType` | `query` | `ServiceTypeListDomainConfigurations` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ServiceTypeListDomainConfigurations` | `serviceTypeListDomainConfigurationsSchema` | `src/models/service-type-list-domain-configurations.ts` |
| `ListDomainConfigurationsResponse` | `listDomainConfigurationsResponseSchema` | `src/models/list-domain-configurations-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateDomainConfiguration

- **Signature**: `updateDomainConfiguration(request: DomainConfigurations.UpdateDomainConfigurationRequest, options?: RequestOptions): ApiPromise<UpdateDomainConfigurationResponse, DomainConfigurations.UpdateDomainConfigurationError>`
- **Wire**: `PUT /domainConfigurations/{domainConfigurationName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDomainConfigurationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `DomainConfigurations.UpdateDomainConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"certificateValidationException"` [400] `CertificateValidationException` · `"internalFailureException"` [500] `InternalFailureException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainConfigurations.UpdateDomainConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainConfigurationName` | `path` | `string` | yes |
| `body` | `body` | `DomainConfigurationsRequestUpdateDomainConfiguration` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainConfigurationsRequestUpdateDomainConfiguration` | `domainConfigurationsRequestUpdateDomainConfigurationSchema` | `src/models/domain-configurations-request-update-domain-configuration.ts` |
| `UpdateDomainConfigurationResponse` | `updateDomainConfigurationResponseSchema` | `src/models/update-domain-configuration-response.ts` |
| `CertificateValidationException` | `certificateValidationExceptionSchema` | `src/models/certificate-validation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

