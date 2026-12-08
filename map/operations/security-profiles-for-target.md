<!-- Generated file — do not edit; regenerated with the SDK. -->

# SecurityProfilesForTarget — operations

Accessor: `client.securityProfilesForTarget` · Source: `src/resources/security-profiles-for-target.ts` · 1 operation · Request and error types: namespace `SecurityProfilesForTarget`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listSecurityProfilesForTarget

- **Signature**: `listSecurityProfilesForTarget(request: SecurityProfilesForTarget.ListSecurityProfilesForTargetRequest, options?: RequestOptions): ApiPromise<ListSecurityProfilesForTargetResponse, SecurityProfilesForTarget.ListSecurityProfilesForTargetError>`
- **Wire**: `GET /security-profiles-for-target`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSecurityProfilesForTargetResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `SecurityProfilesForTarget.ListSecurityProfilesForTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfilesForTarget.ListSecurityProfilesForTargetRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `securityProfileTargetArn` | `query` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `recursive` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSecurityProfilesForTargetResponse` | `listSecurityProfilesForTargetResponseSchema` | `src/models/list-security-profiles-for-target-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

