<!-- Generated file — do not edit; regenerated with the SDK. -->

# CertificateApi — operations

Accessor: `client.certificateApi` · Source: `src/resources/certificate-api.ts` · 2 operations · Request and error types: namespace `CertificateApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### registerCertificate

- **Signature**: `registerCertificate(request?: CertificateApi.RegisterCertificateRequest, options?: RequestOptions): ApiPromise<RegisterCertificateResponse, CertificateApi.RegisterCertificateError>`
- **Wire**: `POST /certificate/register`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterCertificateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CertificateApi.RegisterCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"certificateConflictException"` [409] `CertificateConflictException` · `"certificateStateException"` [406] `CertificateStateException` · `"certificateValidationException"` [400] `CertificateValidationException` · `"internalFailureException"` [500] `InternalFailureException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CertificateApi.RegisterCertificateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `setAsActive` | `query` | `boolean` | no |
| `body` | `body` | `CertificateRegisterRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CertificateRegisterRequest` | `certificateRegisterRequestSchema` | `src/models/certificate-register-request.ts` |
| `RegisterCertificateResponse` | `registerCertificateResponseSchema` | `src/models/register-certificate-response.ts` |
| `CertificateConflictException` | `certificateConflictExceptionSchema` | `src/models/certificate-conflict-exception.ts` |
| `CertificateStateException` | `certificateStateExceptionSchema` | `src/models/certificate-state-exception.ts` |
| `CertificateValidationException` | `certificateValidationExceptionSchema` | `src/models/certificate-validation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### registerCertificateWithoutCa

- **Signature**: `registerCertificateWithoutCa(request?: CertificateApi.RegisterCertificateWithoutCaRequest, options?: RequestOptions): ApiPromise<RegisterCertificateWithoutCaResponse, CertificateApi.RegisterCertificateWithoutCaError>`
- **Wire**: `POST /certificate/register-no-ca`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterCertificateWithoutCaResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CertificateApi.RegisterCertificateWithoutCaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"certificateStateException"` [406] `CertificateStateException` · `"certificateValidationException"` [400] `CertificateValidationException` · `"internalFailureException"` [500] `InternalFailureException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CertificateApi.RegisterCertificateWithoutCaRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CertificateRegisterNoCaRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CertificateRegisterNoCaRequest` | `certificateRegisterNoCaRequestSchema` | `src/models/certificate-register-no-ca-request.ts` |
| `RegisterCertificateWithoutCaResponse` | `registerCertificateWithoutCaResponseSchema` | `src/models/register-certificate-without-ca-response.ts` |
| `CertificateStateException` | `certificateStateExceptionSchema` | `src/models/certificate-state-exception.ts` |
| `CertificateValidationException` | `certificateValidationExceptionSchema` | `src/models/certificate-validation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

