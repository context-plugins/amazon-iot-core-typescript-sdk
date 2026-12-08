<!-- Generated file — do not edit; regenerated with the SDK. -->

# BehaviorModelTraining — operations

Accessor: `client.behaviorModelTraining` · Source: `src/resources/behavior-model-training.ts` · 1 operation · Request and error types: namespace `BehaviorModelTraining`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getBehaviorModelTrainingSummaries

- **Signature**: `getBehaviorModelTrainingSummaries(request?: BehaviorModelTraining.GetBehaviorModelTrainingSummariesRequest, options?: RequestOptions): ApiPromise<GetBehaviorModelTrainingSummariesResponse, BehaviorModelTraining.GetBehaviorModelTrainingSummariesError>`
- **Wire**: `GET /behavior-model-training/summaries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetBehaviorModelTrainingSummariesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `BehaviorModelTraining.GetBehaviorModelTrainingSummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BehaviorModelTraining.GetBehaviorModelTrainingSummariesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `securityProfileName` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBehaviorModelTrainingSummariesResponse` | `getBehaviorModelTrainingSummariesResponseSchema` | `src/models/get-behavior-model-training-summaries-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

