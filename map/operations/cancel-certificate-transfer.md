<!-- Generated file — do not edit; regenerated with the SDK. -->

# CancelCertificateTransfer — operations

Accessor: `client.cancelCertificateTransfer` · Source: `src/resources/cancel-certificate-transfer.ts` · 1 operation · Request and error types: namespace `CancelCertificateTransfer`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelCertificateTransfer

- **Signature**: `cancelCertificateTransfer(request: CancelCertificateTransfer.CancelCertificateTransferRequest, options?: RequestOptions): ApiPromise<string, CancelCertificateTransfer.CancelCertificateTransferError>`
- **Wire**: `PATCH /cancel-certificate-transfer/{certificateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CancelCertificateTransfer.CancelCertificateTransferError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"transferAlreadyCompletedException"` [410] `TransferAlreadyCompletedException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CancelCertificateTransfer.CancelCertificateTransferRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `certificateId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TransferAlreadyCompletedException` | `transferAlreadyCompletedExceptionSchema` | `src/models/transfer-already-completed-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

