<!-- Generated file — do not edit; regenerated with the SDK. -->

# Authorizers — operations

Accessor: `client.authorizers` · Source: `src/resources/authorizers.ts` · 1 operation · Request and error types: namespace `Authorizers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listAuthorizers2

- **Signature**: `listAuthorizers2(request?: Authorizers.ListAuthorizers2Request, options?: RequestOptions): ApiPromise<ListAuthorizersResponse, Authorizers.ListAuthorizers2Error>`
- **Wire**: `GET /authorizers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAuthorizersResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Authorizers.ListAuthorizers2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authorizers.ListAuthorizers2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `pageSize` | `query` | `number` | no |
| `marker` | `query` | `string` | no |
| `isAscendingOrder` | `query` | `boolean` | no |
| `status` | `query` | `StatusListAuthorizers` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListAuthorizers` | `statusListAuthorizersSchema` | `src/models/status-list-authorizers.ts` |
| `ListAuthorizersResponse` | `listAuthorizersResponseSchema` | `src/models/list-authorizers-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

