<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransferCertificate — operations

Accessor: `client.transferCertificate` · Source: `src/resources/transfer-certificate.ts` · 1 operation · Request and error types: namespace `TransferCertificate`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### transferCertificate

- **Signature**: `transferCertificate(request: TransferCertificate.TransferCertificateRequestParams, options?: RequestOptions): ApiPromise<TransferCertificateResponse, TransferCertificate.TransferCertificateError>`
- **Wire**: `PATCH /transfer-certificate/{certificateId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TransferCertificateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `TransferCertificate.TransferCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"certificateStateException"` [406] `CertificateStateException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"transferConflictException"` [409] `TransferConflictException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TransferCertificate.TransferCertificateRequestParams` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `certificateId` | `path` | `string` | yes |
| `targetAwsAccount` | `query` | `string` | yes |
| `body` | `body` | `TransferCertificateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TransferCertificateRequest` | `transferCertificateRequestSchema` | `src/models/transfer-certificate-request.ts` |
| `TransferCertificateResponse` | `transferCertificateResponseSchema` | `src/models/transfer-certificate-response.ts` |
| `CertificateStateException` | `certificateStateExceptionSchema` | `src/models/certificate-state-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TransferConflictException` | `transferConflictExceptionSchema` | `src/models/transfer-conflict-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

