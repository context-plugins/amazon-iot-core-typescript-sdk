<!-- Generated file — do not edit; regenerated with the SDK. -->

# RejectCertificateTransfer — operations

Accessor: `client.rejectCertificateTransfer` · Source: `src/resources/reject-certificate-transfer.ts` · 1 operation · Request and error types: namespace `RejectCertificateTransfer`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### rejectCertificateTransfer

- **Signature**: `rejectCertificateTransfer(request: RejectCertificateTransfer.RejectCertificateTransferRequestParams, options?: RequestOptions): ApiPromise<string, RejectCertificateTransfer.RejectCertificateTransferError>`
- **Wire**: `PATCH /reject-certificate-transfer/{certificateId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `RejectCertificateTransfer.RejectCertificateTransferError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"transferAlreadyCompletedException"` [410] `TransferAlreadyCompletedException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RejectCertificateTransfer.RejectCertificateTransferRequestParams` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `certificateId` | `path` | `string` | yes |
| `body` | `body` | `RejectCertificateTransferRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RejectCertificateTransferRequest` | `rejectCertificateTransferRequestSchema` | `src/models/reject-certificate-transfer-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TransferAlreadyCompletedException` | `transferAlreadyCompletedExceptionSchema` | `src/models/transfer-already-completed-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

