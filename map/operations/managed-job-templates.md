<!-- Generated file — do not edit; regenerated with the SDK. -->

# ManagedJobTemplates — operations

Accessor: `client.managedJobTemplates` · Source: `src/resources/managed-job-templates.ts` · 2 operations · Request and error types: namespace `ManagedJobTemplates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeManagedJobTemplate

- **Signature**: `describeManagedJobTemplate(request: ManagedJobTemplates.DescribeManagedJobTemplateRequest, options?: RequestOptions): ApiPromise<DescribeManagedJobTemplateResponse, ManagedJobTemplates.DescribeManagedJobTemplateError>`
- **Wire**: `GET /managed-job-templates/{templateName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeManagedJobTemplateResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ManagedJobTemplates.DescribeManagedJobTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ManagedJobTemplates.DescribeManagedJobTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `templateName` | `path` | `string` | yes |
| `templateVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeManagedJobTemplateResponse` | `describeManagedJobTemplateResponseSchema` | `src/models/describe-managed-job-template-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listManagedJobTemplates

- **Signature**: `listManagedJobTemplates(request?: ManagedJobTemplates.ListManagedJobTemplatesRequest, options?: RequestOptions): ApiPromise<ListManagedJobTemplatesResponse, ManagedJobTemplates.ListManagedJobTemplatesError>`
- **Wire**: `GET /managed-job-templates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListManagedJobTemplatesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `ManagedJobTemplates.ListManagedJobTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ManagedJobTemplates.ListManagedJobTemplatesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `templateName` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListManagedJobTemplatesResponse` | `listManagedJobTemplatesResponseSchema` | `src/models/list-managed-job-templates-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

