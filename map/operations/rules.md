<!-- Generated file — do not edit; regenerated with the SDK. -->

# Rules — operations

Accessor: `client.rules` · Source: `src/resources/rules.ts` · 7 operations · Request and error types: namespace `Rules`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTopicRule

- **Signature**: `createTopicRule(request: Rules.CreateTopicRuleRequest, options?: RequestOptions): ApiPromise<string, Rules.CreateTopicRuleError>`
- **Wire**: `POST /rules/{ruleName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Rules.CreateTopicRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.CreateTopicRuleRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `ruleName` | `path` | — | `string` | yes |
| `xAmzTagging` | `header` | `x-amz-tagging` | `string` | no |
| `body` | `body` | — | `TopicRulePayload` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TopicRulePayload` | `topicRulePayloadSchema` | `src/models/topic-rule-payload.ts` |
| `ConflictingResourceUpdateException` | `conflictingResourceUpdateExceptionSchema` | `src/models/conflicting-resource-update-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteTopicRule

- **Signature**: `deleteTopicRule(request: Rules.DeleteTopicRuleRequest, options?: RequestOptions): ApiPromise<string, Rules.DeleteTopicRuleError>`
- **Wire**: `DELETE /rules/{ruleName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Rules.DeleteTopicRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.DeleteTopicRuleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ruleName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictingResourceUpdateException` | `conflictingResourceUpdateExceptionSchema` | `src/models/conflicting-resource-update-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### disableTopicRule

- **Signature**: `disableTopicRule(request: Rules.DisableTopicRuleRequest, options?: RequestOptions): ApiPromise<string, Rules.DisableTopicRuleError>`
- **Wire**: `POST /rules/{ruleName}/disable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Rules.DisableTopicRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.DisableTopicRuleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ruleName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictingResourceUpdateException` | `conflictingResourceUpdateExceptionSchema` | `src/models/conflicting-resource-update-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### enableTopicRule

- **Signature**: `enableTopicRule(request: Rules.EnableTopicRuleRequest, options?: RequestOptions): ApiPromise<string, Rules.EnableTopicRuleError>`
- **Wire**: `POST /rules/{ruleName}/enable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Rules.EnableTopicRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.EnableTopicRuleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ruleName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictingResourceUpdateException` | `conflictingResourceUpdateExceptionSchema` | `src/models/conflicting-resource-update-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getTopicRule

- **Signature**: `getTopicRule(request: Rules.GetTopicRuleRequest, options?: RequestOptions): ApiPromise<GetTopicRuleResponse, Rules.GetTopicRuleError>`
- **Wire**: `GET /rules/{ruleName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTopicRuleResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Rules.GetTopicRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.GetTopicRuleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ruleName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTopicRuleResponse` | `getTopicRuleResponseSchema` | `src/models/get-topic-rule-response.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listTopicRules

- **Signature**: `listTopicRules(request?: Rules.ListTopicRulesRequest, options?: RequestOptions): ApiPromise<ListTopicRulesResponse, Rules.ListTopicRulesError>`
- **Wire**: `GET /rules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTopicRulesResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Rules.ListTopicRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.ListTopicRulesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `topic` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `ruleDisabled` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTopicRulesResponse` | `listTopicRulesResponseSchema` | `src/models/list-topic-rules-response.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### replaceTopicRule

- **Signature**: `replaceTopicRule(request: Rules.ReplaceTopicRuleRequest, options?: RequestOptions): ApiPromise<string, Rules.ReplaceTopicRuleError>`
- **Wire**: `PATCH /rules/{ruleName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Rules.ReplaceTopicRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingResourceUpdateException"` [409] `ConflictingResourceUpdateException` · `"internalException"` [500] `InternalException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.ReplaceTopicRuleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ruleName` | `path` | `string` | yes |
| `body` | `body` | `TopicRulePayload` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TopicRulePayload` | `topicRulePayloadSchema` | `src/models/topic-rule-payload.ts` |
| `ConflictingResourceUpdateException` | `conflictingResourceUpdateExceptionSchema` | `src/models/conflicting-resource-update-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

