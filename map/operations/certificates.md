<!-- Generated file — do not edit; regenerated with the SDK. -->

# Certificates — operations

Accessor: `client.certificates` · Source: `src/resources/certificates.ts` · 10 operations · Request and error types: namespace `Certificates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateWirelessGatewayWithCertificate

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateWirelessGatewayWithCertificate(request: Certificates.AssociateWirelessGatewayWithCertificateRequest, options?: RequestOptions): ApiPromise<AssociateWirelessGatewayWithCertificateResponse, Certificates.AssociateWirelessGatewayWithCertificateError>`
- **Wire**: `PUT /wireless-gateways/{Id}/certificate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateWirelessGatewayWithCertificateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Certificates.AssociateWirelessGatewayWithCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.AssociateWirelessGatewayWithCertificateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `body` | `body` | — | `WirelessGatewaysCertificateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WirelessGatewaysCertificateRequest` | `wirelessGatewaysCertificateRequestSchema` | `src/models/wireless-gateways-certificate-request.ts` |
| `AssociateWirelessGatewayWithCertificateResponse` | `associateWirelessGatewayWithCertificateResponseSchema` | `src/models/associate-wireless-gateway-with-certificate-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### createCertificateFromCsr

- **Signature**: `createCertificateFromCsr(request?: Certificates.CreateCertificateFromCsrRequest, options?: RequestOptions): ApiPromise<CreateCertificateFromCsrResponse, Certificates.CreateCertificateFromCsrError>`
- **Wire**: `POST /certificates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCertificateFromCsrResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Certificates.CreateCertificateFromCsrError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.CreateCertificateFromCsrRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `setAsActive` | `query` | `boolean` | no |
| `body` | `body` | `CertificatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CertificatesRequest` | `certificatesRequestSchema` | `src/models/certificates-request.ts` |
| `CreateCertificateFromCsrResponse` | `createCertificateFromCsrResponseSchema` | `src/models/create-certificate-from-csr-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteCertificate

- **Signature**: `deleteCertificate(request: Certificates.DeleteCertificateRequest, options?: RequestOptions): ApiPromise<string, Certificates.DeleteCertificateError>`
- **Wire**: `DELETE /certificates/{certificateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Certificates.DeleteCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"certificateStateException"` [406] `CertificateStateException` · `"deleteConflictException"` [409] `DeleteConflictException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.DeleteCertificateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `certificateId` | `path` | `string` | yes |
| `forceDelete` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CertificateStateException` | `certificateStateExceptionSchema` | `src/models/certificate-state-exception.ts` |
| `DeleteConflictException` | `deleteConflictExceptionSchema` | `src/models/delete-conflict-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### describeCertificate

- **Signature**: `describeCertificate(request: Certificates.DescribeCertificateRequest, options?: RequestOptions): ApiPromise<DescribeCertificateResponse, Certificates.DescribeCertificateError>`
- **Wire**: `GET /certificates/{certificateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeCertificateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Certificates.DescribeCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.DescribeCertificateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `certificateId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeCertificateResponse` | `describeCertificateResponseSchema` | `src/models/describe-certificate-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### disassociateWirelessGatewayFromCertificate

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateWirelessGatewayFromCertificate(request: Certificates.DisassociateWirelessGatewayFromCertificateRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Certificates.DisassociateWirelessGatewayFromCertificateError>`
- **Wire**: `DELETE /wireless-gateways/{Id}/certificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Certificates.DisassociateWirelessGatewayFromCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.DisassociateWirelessGatewayFromCertificateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### getWirelessGatewayCertificate

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getWirelessGatewayCertificate(request: Certificates.GetWirelessGatewayCertificateRequest, options?: RequestOptions): ApiPromise<GetWirelessGatewayCertificateResponse, Certificates.GetWirelessGatewayCertificateError>`
- **Wire**: `GET /wireless-gateways/{Id}/certificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetWirelessGatewayCertificateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Certificates.GetWirelessGatewayCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.GetWirelessGatewayCertificateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetWirelessGatewayCertificateResponse` | `getWirelessGatewayCertificateResponseSchema` | `src/models/get-wireless-gateway-certificate-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### listCertificates

- **Signature**: `listCertificates(request?: Certificates.ListCertificatesRequest, options?: RequestOptions): ApiPromise<ListCertificatesResponse, Certificates.ListCertificatesError>`
- **Wire**: `GET /certificates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCertificatesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Certificates.ListCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.ListCertificatesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `pageSize` | `query` | `number` | no |
| `marker` | `query` | `string` | no |
| `isAscendingOrder` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCertificatesResponse` | `listCertificatesResponseSchema` | `src/models/list-certificates-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### registerCertificate2

- **Signature**: `registerCertificate2(request?: Certificates.RegisterCertificate2Request, options?: RequestOptions): ApiPromise<RegisterCertificateResponse, Certificates.RegisterCertificate2Error>`
- **Wire**: `POST /certificate/register`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterCertificateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Certificates.RegisterCertificate2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"certificateConflictException"` [409] `CertificateConflictException` · `"certificateStateException"` [406] `CertificateStateException` · `"certificateValidationException"` [400] `CertificateValidationException` · `"internalFailureException"` [500] `InternalFailureException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.RegisterCertificate2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `setAsActive` | `query` | `boolean` | no |
| `body` | `body` | `CertificateRegisterRequestAwsIoTCertificatesApi` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CertificateRegisterRequestAwsIoTCertificatesApi` | `certificateRegisterRequestAwsIoTCertificatesApiSchema` | `src/models/certificate-register-request-aws-io-tcertificates-api.ts` |
| `RegisterCertificateResponse` | `registerCertificateResponseSchema` | `src/models/register-certificate-response.ts` |
| `CertificateConflictException` | `certificateConflictExceptionSchema` | `src/models/certificate-conflict-exception.ts` |
| `CertificateStateException` | `certificateStateExceptionSchema` | `src/models/certificate-state-exception.ts` |
| `CertificateValidationException` | `certificateValidationExceptionSchema` | `src/models/certificate-validation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### registerCertificateWithoutCa2

- **Signature**: `registerCertificateWithoutCa2(request?: Certificates.RegisterCertificateWithoutCa2Request, options?: RequestOptions): ApiPromise<RegisterCertificateWithoutCaResponse, Certificates.RegisterCertificateWithoutCa2Error>`
- **Wire**: `POST /certificate/register-no-ca`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterCertificateWithoutCaResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Certificates.RegisterCertificateWithoutCa2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"certificateStateException"` [406] `CertificateStateException` · `"certificateValidationException"` [400] `CertificateValidationException` · `"internalFailureException"` [500] `InternalFailureException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.RegisterCertificateWithoutCa2Request` (1):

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

### updateCertificate

- **Signature**: `updateCertificate(request: Certificates.UpdateCertificateRequest, options?: RequestOptions): ApiPromise<string, Certificates.UpdateCertificateError>`
- **Wire**: `PUT /certificates/{certificateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Certificates.UpdateCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"certificateStateException"` [406] `CertificateStateException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificates.UpdateCertificateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `certificateId` | `path` | `string` | yes |
| `newStatus` | `query` | `NewStatusAwsIoTCertificatesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `NewStatusAwsIoTCertificatesApi` | `newStatusAwsIoTCertificatesApiSchema` | `src/models/new-status-aws-io-tcertificates-api.ts` |
| `CertificateStateException` | `certificateStateExceptionSchema` | `src/models/certificate-state-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

