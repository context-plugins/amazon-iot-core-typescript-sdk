<!-- Generated file — do not edit; regenerated with the SDK. -->

# Cacertificates — operations

Accessor: `client.cacertificates` · Source: `src/resources/cacertificates.ts` · 5 operations · Request and error types: namespace `Cacertificates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteCaCertificate2

- **Signature**: `deleteCaCertificate2(request: Cacertificates.DeleteCaCertificate2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Cacertificates.DeleteCaCertificate2Error>`
- **Wire**: `DELETE /cacertificate/{certificateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Cacertificates.DeleteCaCertificate2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"certificateStateException"` [406] `CertificateStateException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cacertificates.DeleteCaCertificate2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `certificateId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CertificateStateException` | `certificateStateExceptionSchema` | `src/models/certificate-state-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### describeCaCertificate2

- **Signature**: `describeCaCertificate2(request: Cacertificates.DescribeCaCertificate2Request, options?: RequestOptions): ApiPromise<DescribeCaCertificateResponse, Cacertificates.DescribeCaCertificate2Error>`
- **Wire**: `GET /cacertificate/{certificateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeCaCertificateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Cacertificates.DescribeCaCertificate2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cacertificates.DescribeCaCertificate2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `certificateId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeCaCertificateResponse` | `describeCaCertificateResponseSchema` | `src/models/describe-ca-certificate-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listCaCertificates

- **Signature**: `listCaCertificates(request?: Cacertificates.ListCaCertificatesRequest, options?: RequestOptions): ApiPromise<ListCaCertificatesResponse, Cacertificates.ListCaCertificatesError>`
- **Wire**: `GET /cacertificates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCaCertificatesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Cacertificates.ListCaCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cacertificates.ListCaCertificatesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `pageSize` | `query` | `number` | no |
| `marker` | `query` | `string` | no |
| `isAscendingOrder` | `query` | `boolean` | no |
| `templateName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCaCertificatesResponse` | `listCaCertificatesResponseSchema` | `src/models/list-ca-certificates-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### registerCaCertificate2

- **Signature**: `registerCaCertificate2(request?: Cacertificates.RegisterCaCertificate2Request, options?: RequestOptions): ApiPromise<RegisterCaCertificateResponse, Cacertificates.RegisterCaCertificate2Error>`
- **Wire**: `POST /cacertificate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterCaCertificateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Cacertificates.RegisterCaCertificate2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"certificateValidationException"` [400] `CertificateValidationException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cacertificates.RegisterCaCertificate2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `setAsActive` | `query` | `boolean` | no |
| `allowAutoRegistration` | `query` | `boolean` | no |
| `body` | `body` | `CacertificateRequestRegisterCaCertificate` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CacertificateRequestRegisterCaCertificate` | `cacertificateRequestRegisterCaCertificateSchema` | `src/models/cacertificate-request-register-ca-certificate.ts` |
| `RegisterCaCertificateResponse` | `registerCaCertificateResponseSchema` | `src/models/register-ca-certificate-response.ts` |
| `CertificateValidationException` | `certificateValidationExceptionSchema` | `src/models/certificate-validation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateCaCertificate2

- **Signature**: `updateCaCertificate2(request: Cacertificates.UpdateCaCertificate2Request, options?: RequestOptions): ApiPromise<string, Cacertificates.UpdateCaCertificate2Error>`
- **Wire**: `PUT /cacertificate/{certificateId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Cacertificates.UpdateCaCertificate2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cacertificates.UpdateCaCertificate2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `certificateId` | `path` | `string` | yes |
| `newStatus` | `query` | `NewStatus` | no |
| `newAutoRegistrationStatus` | `query` | `NewAutoRegistrationStatus` | no |
| `body` | `body` | `CacertificateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NewStatus` | `newStatusSchema` | `src/models/new-status.ts` |
| `NewAutoRegistrationStatus` | `newAutoRegistrationStatusSchema` | `src/models/new-auto-registration-status.ts` |
| `CacertificateRequest` | `cacertificateRequestSchema` | `src/models/cacertificate-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

