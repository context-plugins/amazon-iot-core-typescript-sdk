<!-- Generated file — do not edit; regenerated with the SDK. -->

# CertificatesByCa — operations

Accessor: `client.certificatesByCa` · Source: `src/resources/certificates-by-ca.ts` · 1 operation · Request and error types: namespace `CertificatesByCa`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listCertificatesByCa

- **Signature**: `listCertificatesByCa(request: CertificatesByCa.ListCertificatesByCaRequest, options?: RequestOptions): ApiPromise<ListCertificatesByCaResponse, CertificatesByCa.ListCertificatesByCaError>`
- **Wire**: `GET /certificates-by-ca/{caCertificateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCertificatesByCaResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CertificatesByCa.ListCertificatesByCaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CertificatesByCa.ListCertificatesByCaRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `caCertificateId` | `path` | `string` | yes |
| `pageSize` | `query` | `number` | no |
| `marker` | `query` | `string` | no |
| `isAscendingOrder` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCertificatesByCaResponse` | `listCertificatesByCaResponseSchema` | `src/models/list-certificates-by-ca-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

