<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tags — operations

Accessor: `client.tags` · Source: `src/resources/tags.ts` · 7 operations · Request and error types: namespace `Tags`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listTagsForResource

- **Signature**: `listTagsForResource(request: Tags.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<ListTagsForResourceResponse, Tags.ListTagsForResourceError>`
- **Wire**: `GET /tags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTagsForResourceResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Tags.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.ListTagsForResourceRequestParams` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `query` | `string` | yes |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTagsForResourceResponse` | `listTagsForResourceResponseSchema` | `src/models/list-tags-for-resource-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listTagsForResourceAwsIoTTagsApi

- **Server**: `quinary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResourceAwsIoTTagsApi(request: Tags.ListTagsForResourceAwsIoTTagsApiRequest, options?: RequestOptions): ApiPromise<ApiIotdeviceadvisorListTagsForResourceResponse, Tags.ListTagsForResourceAwsIoTTagsApiError>`
- **Wire**: `GET /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiIotdeviceadvisorListTagsForResourceResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Tags.ListTagsForResourceAwsIoTTagsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotdeviceadvisorInternalServerException"` [500] `ApiIotdeviceadvisorInternalServerException` · `"apiIotdeviceadvisorResourceNotFoundException"` [404] `ApiIotdeviceadvisorResourceNotFoundException` · `"apiIotdeviceadvisorValidationException"` [400] `ApiIotdeviceadvisorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.ListTagsForResourceAwsIoTTagsApiRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiIotdeviceadvisorListTagsForResourceResponse` | `apiIotdeviceadvisorListTagsForResourceResponseSchema` | `src/models/api-iotdeviceadvisor-list-tags-for-resource-response.ts` |
| `ApiIotdeviceadvisorInternalServerException` | `apiIotdeviceadvisorInternalServerExceptionSchema` | `src/models/api-iotdeviceadvisor-internal-server-exception.ts` |
| `ApiIotdeviceadvisorResourceNotFoundException` | `apiIotdeviceadvisorResourceNotFoundExceptionSchema` | `src/models/api-iotdeviceadvisor-resource-not-found-exception.ts` |
| `ApiIotdeviceadvisorValidationException` | `apiIotdeviceadvisorValidationExceptionSchema` | `src/models/api-iotdeviceadvisor-validation-exception.ts` |

### listTagsForResourceAwsIoTTagsApiPost

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResourceAwsIoTTagsApiPost(request: Tags.ListTagsForResourceAwsIoTTagsApiPostRequest, options?: RequestOptions): ApiPromise<undefined, Tags.ListTagsForResourceAwsIoTTagsApiPostError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Tags.ListTagsForResourceAwsIoTTagsApiPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.ListTagsForResourceAwsIoTTagsApiPostRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsIoTTagsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsIoTTagsApi` | `xAmzTargetAwsIoTTagsApiSchema` | `src/models/xamz-target-aws-io-ttags-api.ts` |

### tagResource

- **Signature**: `tagResource(request?: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tags.TagResourceError>`
- **Wire**: `POST /tags`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Tags.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.TagResourceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequest` | `tagsRequestSchema` | `src/models/tags-request.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### tagResourceAwsIoTTagsApi

- **Server**: `quinary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResourceAwsIoTTagsApi(request: Tags.TagResourceAwsIoTTagsApiRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tags.TagResourceAwsIoTTagsApiError>`
- **Wire**: `POST /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Tags.TagResourceAwsIoTTagsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotdeviceadvisorInternalServerException"` [500] `ApiIotdeviceadvisorInternalServerException` · `"apiIotdeviceadvisorResourceNotFoundException"` [404] `ApiIotdeviceadvisorResourceNotFoundException` · `"apiIotdeviceadvisorValidationException"` [400] `ApiIotdeviceadvisorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.TagResourceAwsIoTTagsApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `body` | `body` | `TagsRequestTagResource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequestTagResource` | `tagsRequestTagResourceSchema` | `src/models/tags-request-tag-resource.ts` |
| `ApiIotdeviceadvisorInternalServerException` | `apiIotdeviceadvisorInternalServerExceptionSchema` | `src/models/api-iotdeviceadvisor-internal-server-exception.ts` |
| `ApiIotdeviceadvisorResourceNotFoundException` | `apiIotdeviceadvisorResourceNotFoundExceptionSchema` | `src/models/api-iotdeviceadvisor-resource-not-found-exception.ts` |
| `ApiIotdeviceadvisorValidationException` | `apiIotdeviceadvisorValidationExceptionSchema` | `src/models/api-iotdeviceadvisor-validation-exception.ts` |

### untagResource

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tags.UntagResourceError>`
- **Wire**: `DELETE /tags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Tags.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.UntagResourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `query` | `string` | yes |
| `tagKeys` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### untagResource1

- **Server**: `quinary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource1(request: Tags.UntagResource1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tags.UntagResource1Error>`
- **Wire**: `DELETE /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `Tags.UntagResource1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotdeviceadvisorInternalServerException"` [500] `ApiIotdeviceadvisorInternalServerException` · `"apiIotdeviceadvisorResourceNotFoundException"` [404] `ApiIotdeviceadvisorResourceNotFoundException` · `"apiIotdeviceadvisorValidationException"` [400] `ApiIotdeviceadvisorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.UntagResource1Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `tagKeys` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiIotdeviceadvisorInternalServerException` | `apiIotdeviceadvisorInternalServerExceptionSchema` | `src/models/api-iotdeviceadvisor-internal-server-exception.ts` |
| `ApiIotdeviceadvisorResourceNotFoundException` | `apiIotdeviceadvisorResourceNotFoundExceptionSchema` | `src/models/api-iotdeviceadvisor-resource-not-found-exception.ts` |
| `ApiIotdeviceadvisorValidationException` | `apiIotdeviceadvisorValidationExceptionSchema` | `src/models/api-iotdeviceadvisor-validation-exception.ts` |

