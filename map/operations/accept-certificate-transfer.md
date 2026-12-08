<!-- Generated file — do not edit; regenerated with the SDK. -->

# AcceptCertificateTransfer — operations

Accessor: `client.acceptCertificateTransfer` · Source: `src/resources/accept-certificate-transfer.ts` · 1 operation · Request and error types: namespace `AcceptCertificateTransfer`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptCertificateTransfer

- **Signature**: `acceptCertificateTransfer(request: AcceptCertificateTransfer.AcceptCertificateTransferRequest, options?: RequestOptions): ApiPromise<string, AcceptCertificateTransfer.AcceptCertificateTransferError>`
- **Wire**: `PATCH /accept-certificate-transfer/{certificateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `AcceptCertificateTransfer.AcceptCertificateTransferError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"transferAlreadyCompletedException"` [410] `TransferAlreadyCompletedException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AcceptCertificateTransfer.AcceptCertificateTransferRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `certificateId` | `path` | `string` | yes |
| `setAsActive` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TransferAlreadyCompletedException` | `transferAlreadyCompletedExceptionSchema` | `src/models/transfer-already-completed-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

