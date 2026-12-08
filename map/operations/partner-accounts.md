<!-- Generated file — do not edit; regenerated with the SDK. -->

# PartnerAccounts — operations

Accessor: `client.partnerAccounts` · Source: `src/resources/partner-accounts.ts` · 5 operations · Request and error types: namespace `PartnerAccounts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-core`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateAwsAccountWithPartnerAccount

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateAwsAccountWithPartnerAccount(request?: PartnerAccounts.AssociateAwsAccountWithPartnerAccountRequest, options?: RequestOptions): ApiPromise<AssociateAwsAccountWithPartnerAccountResponse, PartnerAccounts.AssociateAwsAccountWithPartnerAccountError>`
- **Wire**: `POST /partner-accounts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateAwsAccountWithPartnerAccountResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `PartnerAccounts.AssociateAwsAccountWithPartnerAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apiIotwirelessConflictException"` [409] `ApiIotwirelessConflictException` · `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PartnerAccounts.AssociateAwsAccountWithPartnerAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PartnerAccountsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PartnerAccountsRequest` | `partnerAccountsRequestSchema` | `src/models/partner-accounts-request.ts` |
| `AssociateAwsAccountWithPartnerAccountResponse` | `associateAwsAccountWithPartnerAccountResponseSchema` | `src/models/associate-aws-account-with-partner-account-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApiIotwirelessConflictException` | `apiIotwirelessConflictExceptionSchema` | `src/models/api-iotwireless-conflict-exception.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### disassociateAwsAccountFromPartnerAccount

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateAwsAccountFromPartnerAccount(request: PartnerAccounts.DisassociateAwsAccountFromPartnerAccountRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, PartnerAccounts.DisassociateAwsAccountFromPartnerAccountError>`
- **Wire**: `DELETE /partner-accounts/{PartnerAccountId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `PartnerAccounts.DisassociateAwsAccountFromPartnerAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PartnerAccounts.DisassociateAwsAccountFromPartnerAccountRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `partnerAccountId` | `path` | `PartnerAccountId` | `string` | yes |
| `partnerType` | `query` | — | `PartnerType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PartnerType` | `partnerTypeSchema` | `src/models/partner-type.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### getPartnerAccount

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPartnerAccount(request: PartnerAccounts.GetPartnerAccountRequest, options?: RequestOptions): ApiPromise<GetPartnerAccountResponse, PartnerAccounts.GetPartnerAccountError>`
- **Wire**: `GET /partner-accounts/{PartnerAccountId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPartnerAccountResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `PartnerAccounts.GetPartnerAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PartnerAccounts.GetPartnerAccountRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `partnerAccountId` | `path` | `PartnerAccountId` | `string` | yes |
| `partnerType` | `query` | — | `PartnerType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PartnerType` | `partnerTypeSchema` | `src/models/partner-type.ts` |
| `GetPartnerAccountResponse` | `getPartnerAccountResponseSchema` | `src/models/get-partner-account-response.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### listPartnerAccounts

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPartnerAccounts(request?: PartnerAccounts.ListPartnerAccountsRequest, options?: RequestOptions): ApiPromise<ListPartnerAccountsResponse, PartnerAccounts.ListPartnerAccountsError>`
- **Wire**: `GET /partner-accounts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPartnerAccountsResponse`
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `PartnerAccounts.ListPartnerAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PartnerAccounts.ListPartnerAccountsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPartnerAccountsResponse` | `listPartnerAccountsResponseSchema` | `src/models/list-partner-accounts-response.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

### updatePartnerAccount

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updatePartnerAccount(request: PartnerAccounts.UpdatePartnerAccountRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, PartnerAccounts.UpdatePartnerAccountError>`
- **Wire**: `PATCH /partner-accounts/{PartnerAccountId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotCoreError` with `kind: "api"`, an instance of `PartnerAccounts.UpdatePartnerAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiIotwirelessInternalServerException"` [500] `ApiIotwirelessInternalServerException` · `"apiIotwirelessResourceNotFoundException"` [404] `ApiIotwirelessResourceNotFoundException` · `"apiIotwirelessThrottlingException"` [429] `ApiIotwirelessThrottlingException` · `"apiIotwirelessValidationException"` [400] `ApiIotwirelessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PartnerAccounts.UpdatePartnerAccountRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `partnerAccountId` | `path` | `PartnerAccountId` | `string` | yes |
| `partnerType` | `query` | — | `PartnerType` | yes |
| `body` | `body` | — | `PartnerAccountsRequestUpdatePartnerAccount` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PartnerType` | `partnerTypeSchema` | `src/models/partner-type.ts` |
| `PartnerAccountsRequestUpdatePartnerAccount` | `partnerAccountsRequestUpdatePartnerAccountSchema` | `src/models/partner-accounts-request-update-partner-account.ts` |
| `ApiIotwirelessInternalServerException` | `apiIotwirelessInternalServerExceptionSchema` | `src/models/api-iotwireless-internal-server-exception.ts` |
| `ApiIotwirelessResourceNotFoundException` | `apiIotwirelessResourceNotFoundExceptionSchema` | `src/models/api-iotwireless-resource-not-found-exception.ts` |
| `ApiIotwirelessThrottlingException` | `apiIotwirelessThrottlingExceptionSchema` | `src/models/api-iotwireless-throttling-exception.ts` |
| `ApiIotwirelessValidationException` | `apiIotwirelessValidationExceptionSchema` | `src/models/api-iotwireless-validation-exception.ts` |

