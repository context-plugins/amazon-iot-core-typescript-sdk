<!-- Generated file — do not edit; regenerated with the SDK. -->

# Packages — operations

Accessor: `client.packages` · Source: `src/resources/packages.ts` · 5 operations · Request and error types: namespace `Packages`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPackage

- **Signature**: `createPackage(request: Packages.CreatePackageRequest, options?: RequestOptions): ApiPromise<CreatePackageResponse, Packages.CreatePackageError>`
- **Wire**: `PUT /packages/{packageName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePackageResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Packages.CreatePackageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.CreatePackageRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `packageName` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |
| `body` | `body` | `PackagesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PackagesRequest` | `packagesRequestSchema` | `src/models/packages-request.ts` |
| `CreatePackageResponse` | `createPackageResponseSchema` | `src/models/create-package-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deletePackage

- **Signature**: `deletePackage(request: Packages.DeletePackageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Packages.DeletePackageError>`
- **Wire**: `DELETE /packages/{packageName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Packages.DeletePackageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.DeletePackageRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `packageName` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getPackage

- **Signature**: `getPackage(request: Packages.GetPackageRequest, options?: RequestOptions): ApiPromise<GetPackageResponse, Packages.GetPackageError>`
- **Wire**: `GET /packages/{packageName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPackageResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Packages.GetPackageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.GetPackageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `packageName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPackageResponse` | `getPackageResponseSchema` | `src/models/get-package-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listPackages

- **Signature**: `listPackages(request?: Packages.ListPackagesRequest, options?: RequestOptions): ApiPromise<ListPackagesResponse, Packages.ListPackagesError>`
- **Wire**: `GET /packages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPackagesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Packages.ListPackagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.ListPackagesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPackagesResponse` | `listPackagesResponseSchema` | `src/models/list-packages-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updatePackage

- **Signature**: `updatePackage(request: Packages.UpdatePackageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Packages.UpdatePackageError>`
- **Wire**: `PATCH /packages/{packageName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Packages.UpdatePackageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.UpdatePackageRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `packageName` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |
| `body` | `body` | `PackagesRequestUpdatePackage` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PackagesRequestUpdatePackage` | `packagesRequestUpdatePackageSchema` | `src/models/packages-request-update-package.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

