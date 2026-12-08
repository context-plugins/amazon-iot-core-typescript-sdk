<!-- Generated file — do not edit; regenerated with the SDK. -->

# CertificateProviders — operations

Accessor: `client.certificateProviders` · Source: `src/resources/certificate-providers.ts` · 5 operations · Request and error types: namespace `CertificateProviders`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCertificateProvider

- **Signature**: `createCertificateProvider(request: CertificateProviders.CreateCertificateProviderRequest, options?: RequestOptions): ApiPromise<CreateCertificateProviderResponse, CertificateProviders.CreateCertificateProviderError>`
- **Wire**: `POST /certificate-providers/{certificateProviderName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCertificateProviderResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CertificateProviders.CreateCertificateProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CertificateProviders.CreateCertificateProviderRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `certificateProviderName` | `path` | `string` | yes |
| `body` | `body` | `CertificateProvidersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CertificateProvidersRequest` | `certificateProvidersRequestSchema` | `src/models/certificate-providers-request.ts` |
| `CreateCertificateProviderResponse` | `createCertificateProviderResponseSchema` | `src/models/create-certificate-provider-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteCertificateProvider

- **Signature**: `deleteCertificateProvider(request: CertificateProviders.DeleteCertificateProviderRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CertificateProviders.DeleteCertificateProviderError>`
- **Wire**: `DELETE /certificate-providers/{certificateProviderName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CertificateProviders.DeleteCertificateProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"deleteConflictException"` [409] `DeleteConflictException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CertificateProviders.DeleteCertificateProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `certificateProviderName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteConflictException` | `deleteConflictExceptionSchema` | `src/models/delete-conflict-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### describeCertificateProvider

- **Signature**: `describeCertificateProvider(request: CertificateProviders.DescribeCertificateProviderRequest, options?: RequestOptions): ApiPromise<DescribeCertificateProviderResponse, CertificateProviders.DescribeCertificateProviderError>`
- **Wire**: `GET /certificate-providers/{certificateProviderName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeCertificateProviderResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CertificateProviders.DescribeCertificateProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CertificateProviders.DescribeCertificateProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `certificateProviderName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeCertificateProviderResponse` | `describeCertificateProviderResponseSchema` | `src/models/describe-certificate-provider-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listCertificateProviders

- **Signature**: `listCertificateProviders(request?: CertificateProviders.ListCertificateProvidersRequest, options?: RequestOptions): ApiPromise<ListCertificateProvidersResponse, CertificateProviders.ListCertificateProvidersError>`
- **Wire**: `GET /certificate-providers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCertificateProvidersResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CertificateProviders.ListCertificateProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CertificateProviders.ListCertificateProvidersRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `isAscendingOrder` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCertificateProvidersResponse` | `listCertificateProvidersResponseSchema` | `src/models/list-certificate-providers-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateCertificateProvider

- **Signature**: `updateCertificateProvider(request: CertificateProviders.UpdateCertificateProviderRequest, options?: RequestOptions): ApiPromise<UpdateCertificateProviderResponse, CertificateProviders.UpdateCertificateProviderError>`
- **Wire**: `PUT /certificate-providers/{certificateProviderName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCertificateProviderResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CertificateProviders.UpdateCertificateProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CertificateProviders.UpdateCertificateProviderRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `certificateProviderName` | `path` | `string` | yes |
| `body` | `body` | `CertificateProvidersRequestUpdateCertificateProvider` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CertificateProvidersRequestUpdateCertificateProvider` | `certificateProvidersRequestUpdateCertificateProviderSchema` | `src/models/certificate-providers-request-update-certificate-provider.ts` |
| `UpdateCertificateProviderResponse` | `updateCertificateProviderResponseSchema` | `src/models/update-certificate-provider-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

