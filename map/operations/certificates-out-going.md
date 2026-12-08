<!-- Generated file — do not edit; regenerated with the SDK. -->

# CertificatesOutGoing — operations

Accessor: `client.certificatesOutGoing` · Source: `src/resources/certificates-out-going.ts` · 1 operation · Request and error types: namespace `CertificatesOutGoing`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listOutgoingCertificates

- **Signature**: `listOutgoingCertificates(request?: CertificatesOutGoing.ListOutgoingCertificatesRequest, options?: RequestOptions): ApiPromise<ListOutgoingCertificatesResponse, CertificatesOutGoing.ListOutgoingCertificatesError>`
- **Wire**: `GET /certificates-out-going`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListOutgoingCertificatesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `CertificatesOutGoing.ListOutgoingCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CertificatesOutGoing.ListOutgoingCertificatesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `pageSize` | `query` | `number` | no |
| `marker` | `query` | `string` | no |
| `isAscendingOrder` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListOutgoingCertificatesResponse` | `listOutgoingCertificatesResponseSchema` | `src/models/list-outgoing-certificates-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

