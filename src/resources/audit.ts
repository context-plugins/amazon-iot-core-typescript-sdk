import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { actionStatusSchema, type ActionStatus } from "../models/action-status.js";
import {
  auditConfigurationRequestSchema,
  type AuditConfigurationRequest,
} from "../models/audit-configuration-request.js";
import { auditFindingsRequestSchema, type AuditFindingsRequest } from "../models/audit-findings-request.js";
import {
  auditMitigationactionsTasksRequestSchema,
  type AuditMitigationactionsTasksRequest,
} from "../models/audit-mitigationactions-tasks-request.js";
import {
  auditScheduledauditsRequestUpdateScheduledAuditSchema,
  type AuditScheduledauditsRequestUpdateScheduledAudit,
} from "../models/audit-scheduledaudits-request-update-scheduled-audit.js";
import {
  auditScheduledauditsRequestSchema,
  type AuditScheduledauditsRequest,
} from "../models/audit-scheduledaudits-request.js";
import { auditSuppressionSchema, type AuditSuppression } from "../models/audit-suppression.js";
import {
  auditSuppressionsCreateRequestSchema,
  type AuditSuppressionsCreateRequest,
} from "../models/audit-suppressions-create-request.js";
import {
  auditSuppressionsDeleteRequestSchema,
  type AuditSuppressionsDeleteRequest,
} from "../models/audit-suppressions-delete-request.js";
import {
  auditSuppressionsDescribeRequestSchema,
  type AuditSuppressionsDescribeRequest,
} from "../models/audit-suppressions-describe-request.js";
import {
  auditSuppressionsListRequestSchema,
  type AuditSuppressionsListRequest,
} from "../models/audit-suppressions-list-request.js";
import { auditTasksRequestSchema, type AuditTasksRequest } from "../models/audit-tasks-request.js";
import {
  createScheduledAuditResponseSchema,
  type CreateScheduledAuditResponse,
} from "../models/create-scheduled-audit-response.js";
import {
  describeAccountAuditConfigurationResponseSchema,
  type DescribeAccountAuditConfigurationResponse,
} from "../models/describe-account-audit-configuration-response.js";
import {
  describeAuditFindingResponseSchema,
  type DescribeAuditFindingResponse,
} from "../models/describe-audit-finding-response.js";
import {
  describeAuditMitigationActionsTaskResponseSchema,
  type DescribeAuditMitigationActionsTaskResponse,
} from "../models/describe-audit-mitigation-actions-task-response.js";
import {
  describeAuditSuppressionResponseSchema,
  type DescribeAuditSuppressionResponse,
} from "../models/describe-audit-suppression-response.js";
import {
  describeAuditTaskResponseSchema,
  type DescribeAuditTaskResponse,
} from "../models/describe-audit-task-response.js";
import {
  describeScheduledAuditResponseSchema,
  type DescribeScheduledAuditResponse,
} from "../models/describe-scheduled-audit-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listAuditFindingsResponseSchema,
  type ListAuditFindingsResponse,
} from "../models/list-audit-findings-response.js";
import {
  listAuditMitigationActionsExecutionsResponseSchema,
  type ListAuditMitigationActionsExecutionsResponse,
} from "../models/list-audit-mitigation-actions-executions-response.js";
import {
  listAuditMitigationActionsTasksResponseSchema,
  type ListAuditMitigationActionsTasksResponse,
} from "../models/list-audit-mitigation-actions-tasks-response.js";
import {
  listAuditSuppressionsResponseSchema,
  type ListAuditSuppressionsResponse,
} from "../models/list-audit-suppressions-response.js";
import {
  listAuditTasksResponseSchema,
  type ListAuditTasksResponse,
} from "../models/list-audit-tasks-response.js";
import {
  listRelatedResourcesForAuditFindingResponseSchema,
  type ListRelatedResourcesForAuditFindingResponse,
} from "../models/list-related-resources-for-audit-finding-response.js";
import {
  listScheduledAuditsResponseSchema,
  type ListScheduledAuditsResponse,
} from "../models/list-scheduled-audits-response.js";
import {
  resourceAlreadyExistsExceptionSchema,
  type ResourceAlreadyExistsException,
} from "../models/resource-already-exists-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  startAuditMitigationActionsTaskResponseSchema,
  type StartAuditMitigationActionsTaskResponse,
} from "../models/start-audit-mitigation-actions-task-response.js";
import {
  startOnDemandAuditTaskResponseSchema,
  type StartOnDemandAuditTaskResponse,
} from "../models/start-on-demand-audit-task-response.js";
import {
  taskStatusVariantCkopnpSchema,
  type TaskStatusVariantCkopnp,
} from "../models/task-status-variant-ckopnp.js";
import {
  taskTypeListAuditTasksSchema,
  type TaskTypeListAuditTasks,
} from "../models/task-type-list-audit-tasks.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateScheduledAuditResponseSchema,
  type UpdateScheduledAuditResponse,
} from "../models/update-scheduled-audit-response.js";
import type { Servers } from "../servers.js";

export class Audit {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Audit Mitigation Actions Task
   *
   * @remarks
   * Cancels a mitigation action task that is in progress. If the task is not in progress, an
   * InvalidRequestException occurs. Requires permission to access the
   * CancelAuditMitigationActionsTask action.
   *
   * @returns Success
   *
   * @throws {@link Audit.CancelAuditMitigationActionsTaskError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelAuditMitigationActionsTask(
    request: Audit.CancelAuditMitigationActionsTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.CancelAuditMitigationActionsTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/audit/mitigationactions/tasks/{taskId}/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.CancelAuditMitigationActionsTaskError,
      },
      options,
    );
  }

  /**
   * Cancel Audit Task
   *
   * @remarks
   * Cancels an audit that is in progress. The audit can be either scheduled or on demand. If the
   * audit isn't in progress, an "InvalidRequestException" occurs. Requires permission to access the
   * CancelAuditTask action.
   *
   * @returns Success
   *
   * @throws {@link Audit.CancelAuditTaskError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelAuditTask(
    request: Audit.CancelAuditTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.CancelAuditTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/audit/tasks/{taskId}/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.CancelAuditTaskError,
      },
      options,
    );
  }

  /**
   * Create Audit Suppression
   *
   * @remarks
   * Creates a Device Defender audit suppression. Requires permission to access the
   * CreateAuditSuppression action.
   *
   * @returns Success
   *
   * @throws {@link Audit.CreateAuditSuppressionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAuditSuppression(
    request: Audit.CreateAuditSuppressionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.CreateAuditSuppressionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/suppressions/create"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => auditSuppressionsCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.CreateAuditSuppressionError,
      },
      options,
    );
  }

  /**
   * Create Scheduled Audit
   *
   * @remarks
   * Creates a scheduled audit that is run at a specified time interval. Requires permission to
   * access the CreateScheduledAudit action.
   *
   * @returns Success
   *
   * @throws {@link Audit.CreateScheduledAuditError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createScheduledAudit(
    request: Audit.CreateScheduledAuditRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateScheduledAuditResponse, Audit.CreateScheduledAuditError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/scheduledaudits/{scheduledAuditName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "scheduledAuditName", value: request.scheduledAuditName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => auditScheduledauditsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createScheduledAuditResponseSchema },
        errorFactory: Audit.CreateScheduledAuditError,
      },
      options,
    );
  }

  /**
   * Delete Account Audit Configuration
   *
   * @remarks
   * Restores the default settings for Device Defender audits for this account. Any configuration
   * data you entered is deleted and all audit checks are reset to disabled. Requires permission to
   * access the DeleteAccountAuditConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link Audit.DeleteAccountAuditConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAccountAuditConfiguration(
    request: Audit.DeleteAccountAuditConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.DeleteAccountAuditConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/audit/configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "deleteScheduledAudits",
            value: request.deleteScheduledAudits,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.DeleteAccountAuditConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Audit Suppression
   *
   * @remarks
   * Deletes a Device Defender audit suppression. Requires permission to access the
   * DeleteAuditSuppression action.
   *
   * @returns Success
   *
   * @throws {@link Audit.DeleteAuditSuppressionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAuditSuppression(
    request: Audit.DeleteAuditSuppressionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.DeleteAuditSuppressionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/suppressions/delete"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => auditSuppressionsDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.DeleteAuditSuppressionError,
      },
      options,
    );
  }

  /**
   * Delete Scheduled Audit
   *
   * @remarks
   * Deletes a scheduled audit. Requires permission to access the DeleteScheduledAudit action.
   *
   * @returns Success
   *
   * @throws {@link Audit.DeleteScheduledAuditError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteScheduledAudit(
    request: Audit.DeleteScheduledAuditRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.DeleteScheduledAuditError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/audit/scheduledaudits/{scheduledAuditName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "scheduledAuditName", value: request.scheduledAuditName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.DeleteScheduledAuditError,
      },
      options,
    );
  }

  /**
   * Describe Account Audit Configuration
   *
   * @remarks
   * Gets information about the Device Defender audit settings for this account. Settings include
   * how audit notifications are sent and which audit checks are enabled or disabled. Requires
   * permission to access the DescribeAccountAuditConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link Audit.DescribeAccountAuditConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAccountAuditConfiguration(
    options?: RequestOptions,
  ): ApiPromise<DescribeAccountAuditConfigurationResponse, Audit.DescribeAccountAuditConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAccountAuditConfigurationResponseSchema },
        errorFactory: Audit.DescribeAccountAuditConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Audit Finding
   *
   * @remarks
   * Gets information about a single audit finding. Properties include the reason for noncompliance,
   * the severity of the issue, and the start time when the audit that returned the finding.
   * Requires permission to access the DescribeAuditFinding action.
   *
   * @returns Success
   *
   * @throws {@link Audit.DescribeAuditFindingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAuditFinding(
    request: Audit.DescribeAuditFindingRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAuditFindingResponse, Audit.DescribeAuditFindingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/findings/{findingId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "findingId", value: request.findingId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAuditFindingResponseSchema },
        errorFactory: Audit.DescribeAuditFindingError,
      },
      options,
    );
  }

  /**
   * Describe Audit Mitigation Actions Task
   *
   * @remarks
   * Gets information about an audit mitigation task that is used to apply mitigation actions to a
   * set of audit findings. Properties include the actions being applied, the audit checks to which
   * they're being applied, the task status, and aggregated task statistics.
   *
   * @returns Success
   *
   * @throws {@link Audit.DescribeAuditMitigationActionsTaskError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAuditMitigationActionsTask(
    request: Audit.DescribeAuditMitigationActionsTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAuditMitigationActionsTaskResponse, Audit.DescribeAuditMitigationActionsTaskError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/mitigationactions/tasks/{taskId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAuditMitigationActionsTaskResponseSchema },
        errorFactory: Audit.DescribeAuditMitigationActionsTaskError,
      },
      options,
    );
  }

  /**
   * Describe Audit Suppression
   *
   * @remarks
   * Gets information about a Device Defender audit suppression.
   *
   * @returns Success
   *
   * @throws {@link Audit.DescribeAuditSuppressionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAuditSuppression(
    request: Audit.DescribeAuditSuppressionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeAuditSuppressionResponse, Audit.DescribeAuditSuppressionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/suppressions/describe"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => auditSuppressionsDescribeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeAuditSuppressionResponseSchema },
        errorFactory: Audit.DescribeAuditSuppressionError,
      },
      options,
    );
  }

  /**
   * Describe Audit Task
   *
   * @remarks
   * Gets information about a Device Defender audit. Requires permission to access the
   * DescribeAuditTask action.
   *
   * @returns Success
   *
   * @throws {@link Audit.DescribeAuditTaskError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAuditTask(
    request: Audit.DescribeAuditTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAuditTaskResponse, Audit.DescribeAuditTaskError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/tasks/{taskId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAuditTaskResponseSchema },
        errorFactory: Audit.DescribeAuditTaskError,
      },
      options,
    );
  }

  /**
   * Describe Scheduled Audit
   *
   * @remarks
   * Gets information about a scheduled audit. Requires permission to access the
   * DescribeScheduledAudit action.
   *
   * @returns Success
   *
   * @throws {@link Audit.DescribeScheduledAuditError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeScheduledAudit(
    request: Audit.DescribeScheduledAuditRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeScheduledAuditResponse, Audit.DescribeScheduledAuditError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/scheduledaudits/{scheduledAuditName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "scheduledAuditName", value: request.scheduledAuditName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeScheduledAuditResponseSchema },
        errorFactory: Audit.DescribeScheduledAuditError,
      },
      options,
    );
  }

  /**
   * List Audit Findings
   *
   * @remarks
   * Lists the findings (results) of a Device Defender audit or of the audits performed during a
   * specified time period. (Findings are retained for 90 days.) Requires permission to access the
   * ListAuditFindings action.
   *
   * @returns Success
   *
   * @throws {@link Audit.ListAuditFindingsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAuditFindings(
    request: Audit.ListAuditFindingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAuditFindingsResponse, Audit.ListAuditFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/findings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => auditFindingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAuditFindingsResponseSchema },
        errorFactory: Audit.ListAuditFindingsError,
      },
      options,
    );
  }

  /**
   * List Audit Mitigation Actions Executions
   *
   * @remarks
   * Gets the status of audit mitigation action tasks that were executed. Requires permission to
   * access the ListAuditMitigationActionsExecutions action.
   *
   * @returns Success
   *
   * @throws {@link Audit.ListAuditMitigationActionsExecutionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAuditMitigationActionsExecutions(
    request: Audit.ListAuditMitigationActionsExecutionsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListAuditMitigationActionsExecutionsResponse,
    Audit.ListAuditMitigationActionsExecutionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/mitigationactions/executions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "taskId", value: request.taskId, schema: s.string() },
          { name: "findingId", value: request.findingId, schema: s.string() },
          {
            name: "actionStatus",
            value: request.actionStatus,
            schema: s.optional(s.lazy(() => actionStatusSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAuditMitigationActionsExecutionsResponseSchema },
        errorFactory: Audit.ListAuditMitigationActionsExecutionsError,
      },
      options,
    );
  }

  /**
   * List Audit Mitigation Actions Tasks
   *
   * @remarks
   * Gets a list of audit mitigation action tasks that match the specified filters. Requires
   * permission to access the ListAuditMitigationActionsTasks action.
   *
   * @returns Success
   *
   * @throws {@link Audit.ListAuditMitigationActionsTasksError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAuditMitigationActionsTasks(
    request: Audit.ListAuditMitigationActionsTasksRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAuditMitigationActionsTasksResponse, Audit.ListAuditMitigationActionsTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/mitigationactions/tasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "startTime", value: request.startTime, schema: s.dateTime() },
          { name: "endTime", value: request.endTime, schema: s.dateTime() },
          { name: "auditTaskId", value: request.auditTaskId, schema: s.optional(s.string()) },
          { name: "findingId", value: request.findingId, schema: s.optional(s.string()) },
          {
            name: "taskStatus",
            value: request.taskStatus,
            schema: s.optional(s.lazy(() => taskStatusVariantCkopnpSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAuditMitigationActionsTasksResponseSchema },
        errorFactory: Audit.ListAuditMitigationActionsTasksError,
      },
      options,
    );
  }

  /**
   * List Audit Suppressions
   *
   * @remarks
   * Lists your Device Defender audit listings. Requires permission to access the
   * ListAuditSuppressions action.
   *
   * @returns Success
   *
   * @throws {@link Audit.ListAuditSuppressionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAuditSuppressions(
    request: Audit.ListAuditSuppressionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAuditSuppressionsResponse, Audit.ListAuditSuppressionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/suppressions/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => auditSuppressionsListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAuditSuppressionsResponseSchema },
        errorFactory: Audit.ListAuditSuppressionsError,
      },
      options,
    );
  }

  /**
   * List Audit Tasks
   *
   * @remarks
   * Lists the Device Defender audits that have been performed during a given time period. Requires
   * permission to access the ListAuditTasks action.
   *
   * @returns Success
   *
   * @throws {@link Audit.ListAuditTasksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAuditTasks(
    request: Audit.ListAuditTasksRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAuditTasksResponse, Audit.ListAuditTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/tasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "startTime", value: request.startTime, schema: s.dateTime() },
          { name: "endTime", value: request.endTime, schema: s.dateTime() },
          {
            name: "taskType",
            value: request.taskType,
            schema: s.optional(s.lazy(() => taskTypeListAuditTasksSchema)),
          },
          {
            name: "taskStatus",
            value: request.taskStatus,
            schema: s.optional(s.lazy(() => taskStatusVariantCkopnpSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAuditTasksResponseSchema },
        errorFactory: Audit.ListAuditTasksError,
      },
      options,
    );
  }

  /**
   * List Related Resources For Audit Finding
   *
   * @remarks
   * The related resources of an Audit finding. The following resources can be returned from calling
   * this API: DEVICE_CERTIFICATE CA_CERTIFICATE IOT_POLICY COGNITO_IDENTITY_POOL CLIENT_ID
   * ACCOUNT_SETTINGS ROLE_ALIAS IAM_ROLE ISSUER_CERTIFICATE This API is similar to
   * DescribeAuditFinding's RelatedResources but provides pagination and is not limited to 10
   * resources. When calling DescribeAuditFinding for the intermediate CA revoked for active device
   * certificates check, RelatedResources will not be populated. You must use this API,
   * ListRelatedResourcesForAuditFinding, to list the certificates.
   *
   * @returns Success
   *
   * @throws {@link Audit.ListRelatedResourcesForAuditFindingError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRelatedResourcesForAuditFinding(
    request: Audit.ListRelatedResourcesForAuditFindingRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRelatedResourcesForAuditFindingResponse, Audit.ListRelatedResourcesForAuditFindingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/relatedResources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "findingId", value: request.findingId, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRelatedResourcesForAuditFindingResponseSchema },
        errorFactory: Audit.ListRelatedResourcesForAuditFindingError,
      },
      options,
    );
  }

  /**
   * List Scheduled Audits
   *
   * @remarks
   * Lists all of your scheduled audits. Requires permission to access the ListScheduledAudits
   * action.
   *
   * @returns Success
   *
   * @throws {@link Audit.ListScheduledAuditsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listScheduledAudits(
    request: Audit.ListScheduledAuditsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListScheduledAuditsResponse, Audit.ListScheduledAuditsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/scheduledaudits"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listScheduledAuditsResponseSchema },
        errorFactory: Audit.ListScheduledAuditsError,
      },
      options,
    );
  }

  /**
   * Start Audit Mitigation Actions Task
   *
   * @remarks
   * Starts a task that applies a set of mitigation actions to the specified target. Requires
   * permission to access the StartAuditMitigationActionsTask action.
   *
   * @returns Success
   *
   * @throws {@link Audit.StartAuditMitigationActionsTaskError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startAuditMitigationActionsTask(
    request: Audit.StartAuditMitigationActionsTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<StartAuditMitigationActionsTaskResponse, Audit.StartAuditMitigationActionsTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/mitigationactions/tasks/{taskId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => auditMitigationactionsTasksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startAuditMitigationActionsTaskResponseSchema },
        errorFactory: Audit.StartAuditMitigationActionsTaskError,
      },
      options,
    );
  }

  /**
   * Start On Demand Audit Task
   *
   * @remarks
   * Starts an on-demand Device Defender audit. Requires permission to access the
   * StartOnDemandAuditTask action.
   *
   * @returns Success
   *
   * @throws {@link Audit.StartOnDemandAuditTaskError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startOnDemandAuditTask(
    request: Audit.StartOnDemandAuditTaskRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartOnDemandAuditTaskResponse, Audit.StartOnDemandAuditTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/tasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => auditTasksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startOnDemandAuditTaskResponseSchema },
        errorFactory: Audit.StartOnDemandAuditTaskError,
      },
      options,
    );
  }

  /**
   * Update Account Audit Configuration
   *
   * @remarks
   * Configures or reconfigures the Device Defender audit settings for this account. Settings
   * include how audit notifications are sent and which audit checks are enabled or disabled.
   * Requires permission to access the UpdateAccountAuditConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link Audit.UpdateAccountAuditConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAccountAuditConfiguration(
    request: Audit.UpdateAccountAuditConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.UpdateAccountAuditConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/audit/configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => auditConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.UpdateAccountAuditConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Audit Suppression
   *
   * @remarks
   * Updates a Device Defender audit suppression.
   *
   * @returns Success
   *
   * @throws {@link Audit.UpdateAuditSuppressionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAuditSuppression(
    request: Audit.UpdateAuditSuppressionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.UpdateAuditSuppressionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/audit/suppressions/update"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => auditSuppressionSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.UpdateAuditSuppressionError,
      },
      options,
    );
  }

  /**
   * Update Scheduled Audit
   *
   * @remarks
   * Updates a scheduled audit, including which checks are performed and how often the audit takes
   * place. Requires permission to access the UpdateScheduledAudit action.
   *
   * @returns Success
   *
   * @throws {@link Audit.UpdateScheduledAuditError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateScheduledAudit(
    request: Audit.UpdateScheduledAuditRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateScheduledAuditResponse, Audit.UpdateScheduledAuditError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/audit/scheduledaudits/{scheduledAuditName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "scheduledAuditName", value: request.scheduledAuditName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => auditScheduledauditsRequestUpdateScheduledAuditSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateScheduledAuditResponseSchema },
        errorFactory: Audit.UpdateScheduledAuditError,
      },
      options,
    );
  }
}

export namespace Audit {
  export type CancelAuditMitigationActionsTaskRequest = {
    /** The unique identifier for the task that you want to cancel. */
    taskId: string;
  };

  export class CancelAuditMitigationActionsTaskError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelAuditMitigationActionsTaskError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type CancelAuditTaskRequest = {
    /**
     * The ID of the audit you want to cancel. You can only cancel an audit that is "IN_PROGRESS".
     */
    taskId: string;
  };

  export class CancelAuditTaskError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelAuditTaskError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type CreateAuditSuppressionRequest = {
    body?: AuditSuppressionsCreateRequest;
  };

  export class CreateAuditSuppressionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAuditSuppressionError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 410,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceAlreadyExistsException",
        decode: { kind: "json", schema: resourceAlreadyExistsExceptionSchema },
      },
    ];
  }

  export type CreateScheduledAuditRequest = {
    /** The name you want to give to the scheduled audit. (Max. 128 chars) */
    scheduledAuditName: string;
    body?: AuditScheduledauditsRequest;
  };

  export class CreateScheduledAuditError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateScheduledAuditError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 410,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceAlreadyExistsException",
        decode: { kind: "json", schema: resourceAlreadyExistsExceptionSchema },
      },
    ];
  }

  export type DeleteAccountAuditConfigurationRequest = {
    /** If true, all scheduled audits are deleted. */
    deleteScheduledAudits?: boolean;
  };

  export class DeleteAccountAuditConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccountAuditConfigurationError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DeleteAuditSuppressionRequest = {
    body?: AuditSuppressionsDeleteRequest;
  };

  export class DeleteAuditSuppressionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAuditSuppressionError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
    ];
  }

  export type DeleteScheduledAuditRequest = {
    /** The name of the scheduled audit you want to delete. */
    scheduledAuditName: string;
  };

  export class DeleteScheduledAuditError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteScheduledAuditError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export class DescribeAccountAuditConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAccountAuditConfigurationError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribeAuditFindingRequest = {
    /**
     * A unique identifier for a single audit finding. You can use this identifier to apply
     * mitigation actions to the finding.
     */
    findingId: string;
  };

  export class DescribeAuditFindingError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAuditFindingError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeAuditMitigationActionsTaskRequest = {
    /** The unique identifier for the audit mitigation task. */
    taskId: string;
  };

  export class DescribeAuditMitigationActionsTaskError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAuditMitigationActionsTaskError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeAuditSuppressionRequest = {
    body?: AuditSuppressionsDescribeRequest;
  };

  export class DescribeAuditSuppressionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAuditSuppressionError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeAuditTaskRequest = {
    /** The ID of the audit whose information you want to get. */
    taskId: string;
  };

  export class DescribeAuditTaskError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAuditTaskError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeScheduledAuditRequest = {
    /** The name of the scheduled audit whose information you want to get. */
    scheduledAuditName: string;
  };

  export class DescribeScheduledAuditError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeScheduledAuditError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListAuditFindingsRequest = {
    body?: AuditFindingsRequest;
  };

  export class ListAuditFindingsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAuditFindingsError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
    ];
  }

  export type ListAuditMitigationActionsExecutionsRequest = {
    /**
     * Specify this filter to limit results to actions for a specific audit mitigation actions task.
     */
    taskId: string;
    /**
     * Specify this filter to limit results to those that were applied to a specific audit finding.
     */
    findingId: string;
    /** Specify this filter to limit results to those with a specific status. */
    actionStatus?: ActionStatus;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
  };

  export class ListAuditMitigationActionsExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAuditMitigationActionsExecutionsError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
    ];
  }

  export type ListAuditMitigationActionsTasksRequest = {
    /**
     * Specify this filter to limit results to tasks that began on or after a specific date and
     * time.
     */
    startTime: Date;
    /**
     * Specify this filter to limit results to tasks that were completed or canceled on or before a
     * specific date and time.
     */
    endTime: Date;
    /**
     * Specify this filter to limit results to tasks that were applied to results for a specific
     * audit.
     */
    auditTaskId?: string;
    /**
     * Specify this filter to limit results to tasks that were applied to a specific audit finding.
     */
    findingId?: string;
    /** Specify this filter to limit results to tasks that are in a specific state. */
    taskStatus?: TaskStatusVariantCkopnp;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
  };

  export class ListAuditMitigationActionsTasksError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAuditMitigationActionsTasksError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
    ];
  }

  export type ListAuditSuppressionsRequest = {
    body?: AuditSuppressionsListRequest;
  };

  export class ListAuditSuppressionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAuditSuppressionsError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
    ];
  }

  export type ListAuditTasksRequest = {
    /**
     * The beginning of the time period. Audit information is retained for a limited time (90 days).
     * Requesting a start time prior to what is retained results in an "InvalidRequestException".
     */
    startTime: Date;
    /** The end of the time period. */
    endTime: Date;
    /**
     * A filter to limit the output to the specified type of audit: can be one of
     * "ON_DEMAND_AUDIT_TASK" or "SCHEDULED__AUDIT_TASK".
     */
    taskType?: TaskTypeListAuditTasks;
    /**
     * A filter to limit the output to audits with the specified completion status: can be one of
     * "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED".
     */
    taskStatus?: TaskStatusVariantCkopnp;
    /** The token for the next set of results. */
    nextToken?: string;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
  };

  export class ListAuditTasksError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAuditTasksError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
    ];
  }

  export type ListRelatedResourcesForAuditFindingRequest = {
    /** The finding Id. */
    findingId: string;
    /**
     * A token that can be used to retrieve the next set of results, or null if there are no
     * additional results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
  };

  export class ListRelatedResourcesForAuditFindingError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRelatedResourcesForAuditFindingError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListScheduledAuditsRequest = {
    /** The token for the next set of results. */
    nextToken?: string;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
  };

  export class ListScheduledAuditsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListScheduledAuditsError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
    ];
  }

  export type StartAuditMitigationActionsTaskRequest = {
    /**
     * A unique identifier for the task. You can use this identifier to check the status of the task
     * or to cancel it.
     */
    taskId: string;
    body?: AuditMitigationactionsTasksRequest;
  };

  export class StartAuditMitigationActionsTaskError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartAuditMitigationActionsTaskError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 410,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
    ];
  }

  export type StartOnDemandAuditTaskRequest = {
    body?: AuditTasksRequest;
  };

  export class StartOnDemandAuditTaskError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartOnDemandAuditTaskError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 410,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
    ];
  }

  export type UpdateAccountAuditConfigurationRequest = {
    body?: AuditConfigurationRequest;
  };

  export class UpdateAccountAuditConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAccountAuditConfigurationError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
    ];
  }

  export type UpdateAuditSuppressionRequest = {
    body?: AuditSuppression;
  };

  export class UpdateAuditSuppressionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAuditSuppressionError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type UpdateScheduledAuditRequest = {
    /** The name of the scheduled audit. (Max. 128 chars) */
    scheduledAuditName: string;
    body?: AuditScheduledauditsRequestUpdateScheduledAudit;
  };

  export class UpdateScheduledAuditError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateScheduledAuditError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }
}
