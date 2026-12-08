<!-- Generated file — do not edit; regenerated with the SDK. -->

# TestAuthorization — operations

Accessor: `client.testAuthorization` · Source: `src/resources/test-authorization.ts` · 1 operation · Request and error types: namespace `TestAuthorization`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### testAuthorization

- **Signature**: `testAuthorization(request?: TestAuthorization.TestAuthorizationRequestParams, options?: RequestOptions): ApiPromise<TestAuthorizationResponse, TestAuthorization.TestAuthorizationError>`
- **Wire**: `POST /test-authorization`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TestAuthorizationResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `TestAuthorization.TestAuthorizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TestAuthorization.TestAuthorizationRequestParams` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clientId` | `query` | `string` | no |
| `body` | `body` | `TestAuthorizationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TestAuthorizationRequest` | `testAuthorizationRequestSchema` | `src/models/test-authorization-request.ts` |
| `TestAuthorizationResponse` | `testAuthorizationResponseSchema` | `src/models/test-authorization-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

