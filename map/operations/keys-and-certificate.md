<!-- Generated file — do not edit; regenerated with the SDK. -->

# KeysAndCertificate — operations

Accessor: `client.keysAndCertificate` · Source: `src/resources/keys-and-certificate.ts` · 1 operation · Request and error types: namespace `KeysAndCertificate`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createKeysAndCertificate

- **Signature**: `createKeysAndCertificate(request?: KeysAndCertificate.CreateKeysAndCertificateRequest, options?: RequestOptions): ApiPromise<CreateKeysAndCertificateResponse, KeysAndCertificate.CreateKeysAndCertificateError>`
- **Wire**: `POST /keys-and-certificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateKeysAndCertificateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `KeysAndCertificate.CreateKeysAndCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KeysAndCertificate.CreateKeysAndCertificateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `setAsActive` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateKeysAndCertificateResponse` | `createKeysAndCertificateResponseSchema` | `src/models/create-keys-and-certificate-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

