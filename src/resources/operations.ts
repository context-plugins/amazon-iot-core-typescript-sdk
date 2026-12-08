import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  apiIotdeviceadvisorInternalServerExceptionSchema,
  type ApiIotdeviceadvisorInternalServerException,
} from "../models/api-iotdeviceadvisor-internal-server-exception.js";
import {
  apiIotdeviceadvisorResourceNotFoundExceptionSchema,
  type ApiIotdeviceadvisorResourceNotFoundException,
} from "../models/api-iotdeviceadvisor-resource-not-found-exception.js";
import {
  apiIotdeviceadvisorValidationExceptionSchema,
  type ApiIotdeviceadvisorValidationException,
} from "../models/api-iotdeviceadvisor-validation-exception.js";
import {
  apiIotwirelessConflictExceptionSchema,
  type ApiIotwirelessConflictException,
} from "../models/api-iotwireless-conflict-exception.js";
import {
  apiIotwirelessInternalServerExceptionSchema,
  type ApiIotwirelessInternalServerException,
} from "../models/api-iotwireless-internal-server-exception.js";
import {
  apiIotwirelessResourceNotFoundExceptionSchema,
  type ApiIotwirelessResourceNotFoundException,
} from "../models/api-iotwireless-resource-not-found-exception.js";
import {
  apiIotwirelessThrottlingExceptionSchema,
  type ApiIotwirelessThrottlingException,
} from "../models/api-iotwireless-throttling-exception.js";
import {
  apiIotwirelessValidationExceptionSchema,
  type ApiIotwirelessValidationException,
} from "../models/api-iotwireless-validation-exception.js";
import {
  associateSbomWithPackageVersionResponseSchema,
  type AssociateSbomWithPackageVersionResponse,
} from "../models/associate-sbom-with-package-version-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  describeEncryptionConfigurationResponseSchema,
  type DescribeEncryptionConfigurationResponse,
} from "../models/describe-encryption-configuration-response.js";
import {
  encryptionConfigurationRequestSchema,
  type EncryptionConfigurationRequest,
} from "../models/encryption-configuration-request.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  fuotaTasksMulticastGroupRequestSchema,
  type FuotaTasksMulticastGroupRequest,
} from "../models/fuota-tasks-multicast-group-request.js";
import {
  fuotaTasksWirelessDeviceRequestSchema,
  type FuotaTasksWirelessDeviceRequest,
} from "../models/fuota-tasks-wireless-device-request.js";
import {
  gatewayTimeoutExceptionSchema,
  type GatewayTimeoutException,
} from "../models/gateway-timeout-exception.js";
import {
  getConnectionResponseSchema,
  type GetConnectionResponse,
} from "../models/get-connection-response.js";
import {
  getEventConfigurationByResourceTypesResponseSchema,
  type GetEventConfigurationByResourceTypesResponse,
} from "../models/get-event-configuration-by-resource-types-response.js";
import {
  getMetricConfigurationResponseSchema,
  type GetMetricConfigurationResponse,
} from "../models/get-metric-configuration-response.js";
import { getMetricsResponseSchema, type GetMetricsResponse } from "../models/get-metrics-response.js";
import {
  getPackageConfigurationResponseSchema,
  type GetPackageConfigurationResponse,
} from "../models/get-package-configuration-response.js";
import {
  getPositionEstimateResponseSchema,
  type GetPositionEstimateResponse,
} from "../models/get-position-estimate-response.js";
import { getPositionResponseSchema, type GetPositionResponse } from "../models/get-position-response.js";
import {
  getResourcePositionResponseSchema,
  type GetResourcePositionResponse,
} from "../models/get-resource-position-response.js";
import {
  getRetainedMessageResponseSchema,
  type GetRetainedMessageResponse,
} from "../models/get-retained-message-response.js";
import {
  getServiceEndpointResponseSchema,
  type GetServiceEndpointResponse,
} from "../models/get-service-endpoint-response.js";
import {
  getSuiteRunReportResponseSchema,
  type GetSuiteRunReportResponse,
} from "../models/get-suite-run-report-response.js";
import {
  getThingConnectivityDataResponseSchema,
  type GetThingConnectivityDataResponse,
} from "../models/get-thing-connectivity-data-response.js";
import {
  getV2LoggingOptionsResponseSchema,
  type GetV2LoggingOptionsResponse,
} from "../models/get-v2-logging-options-response.js";
import {
  getWirelessDeviceStatisticsResponseSchema,
  type GetWirelessDeviceStatisticsResponse,
} from "../models/get-wireless-device-statistics-response.js";
import {
  getWirelessGatewayFirmwareInformationResponseSchema,
  type GetWirelessGatewayFirmwareInformationResponse,
} from "../models/get-wireless-gateway-firmware-information-response.js";
import {
  getWirelessGatewayStatisticsResponseSchema,
  type GetWirelessGatewayStatisticsResponse,
} from "../models/get-wireless-gateway-statistics-response.js";
import {
  indexNotReadyExceptionSchema,
  type IndexNotReadyException,
} from "../models/index-not-ready-exception.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listNamedShadowsForThingResponseSchema,
  type ListNamedShadowsForThingResponse,
} from "../models/list-named-shadows-for-thing-response.js";
import {
  listRetainedMessagesResponseSchema,
  type ListRetainedMessagesResponse,
} from "../models/list-retained-messages-response.js";
import {
  listSbomValidationResultsResponseSchema,
  type ListSbomValidationResultsResponse,
} from "../models/list-sbom-validation-results-response.js";
import {
  listSubscriptionsResponseSchema,
  type ListSubscriptionsResponse,
} from "../models/list-subscriptions-response.js";
import {
  listThingPrincipalsV2ResponseSchema,
  type ListThingPrincipalsV2Response,
} from "../models/list-thing-principals-v2-response.js";
import {
  listV2LoggingLevelsResponseSchema,
  type ListV2LoggingLevelsResponse,
} from "../models/list-v2-logging-levels-response.js";
import {
  listWirelessDeviceImportTasksResponseSchema,
  type ListWirelessDeviceImportTasksResponse,
} from "../models/list-wireless-device-import-tasks-response.js";
import {
  methodNotAllowedExceptionSchema,
  type MethodNotAllowedException,
} from "../models/method-not-allowed-exception.js";
import { metricsRequestSchema, type MetricsRequest } from "../models/metrics-request.js";
import {
  multicastGroupsBulkRequestSchema,
  type MulticastGroupsBulkRequest,
} from "../models/multicast-groups-bulk-request.js";
import {
  multicastGroupsWirelessDeviceRequestSchema,
  type MulticastGroupsWirelessDeviceRequest,
} from "../models/multicast-groups-wireless-device-request.js";
import {
  notConfiguredExceptionSchema,
  type NotConfiguredException,
} from "../models/not-configured-exception.js";
import {
  packagesVersionsSbomRequestSchema,
  type PackagesVersionsSbomRequest,
} from "../models/packages-versions-sbom-request.js";
import {
  positionEstimateRequestSchema,
  type PositionEstimateRequest,
} from "../models/position-estimate-request.js";
import { positionsRequestSchema, type PositionsRequest } from "../models/positions-request.js";
import {
  requestEntityTooLargeExceptionSchema,
  type RequestEntityTooLargeException,
} from "../models/request-entity-too-large-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  resourceTypeAwsIoTOperationsApiSchema,
  type ResourceTypeAwsIoTOperationsApi,
} from "../models/resource-type-aws-io-toperations-api.js";
import {
  sendDirectMessageResponseSchema,
  type SendDirectMessageResponse,
} from "../models/send-direct-message-response.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  serviceTypeGetServiceEndpointSchema,
  type ServiceTypeGetServiceEndpoint,
} from "../models/service-type-get-service-endpoint.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  startSingleWirelessDeviceImportTaskResponseSchema,
  type StartSingleWirelessDeviceImportTaskResponse,
} from "../models/start-single-wireless-device-import-task-response.js";
import {
  targetTypeVariantQipmwbSchema,
  type TargetTypeVariantQipmwb,
} from "../models/target-type-variant-qipmwb.js";
import {
  testWirelessDeviceResponseSchema,
  type TestWirelessDeviceResponse,
} from "../models/test-wireless-device-response.js";
import {
  thingPrincipalTypeListThingPrincipalsV2Schema,
  type ThingPrincipalTypeListThingPrincipalsV2,
} from "../models/thing-principal-type-list-thing-principals-v2.js";
import {
  thingsConnectivityDataRequestSchema,
  type ThingsConnectivityDataRequest,
} from "../models/things-connectivity-data-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  v2LoggingLevelRequestSchema,
  type V2LoggingLevelRequest,
} from "../models/v2-logging-level-request.js";
import {
  v2LoggingOptionsRequestSchema,
  type V2LoggingOptionsRequest,
} from "../models/v2-logging-options-request.js";
import {
  validationResultListSbomValidationResultsSchema,
  type ValidationResultListSbomValidationResults,
} from "../models/validation-result-list-sbom-validation-results.js";
import { wirelessDeviceTypeSchema, type WirelessDeviceType } from "../models/wireless-device-type.js";
import {
  wirelessSingleDeviceImportTaskRequestSchema,
  type WirelessSingleDeviceImportTaskRequest,
} from "../models/wireless-single-device-import-task-request.js";
import {
  xAmzMqtt5PayloadFormatIndicatorSchema,
  type XAmzMqtt5PayloadFormatIndicator,
} from "../models/xamz-mqtt5-payload-format-indicator.js";
import {
  xAmzTargetDescribeTunnelSchema,
  type XAmzTargetDescribeTunnel,
} from "../models/xamz-target-describe-tunnel.js";
import {
  xAmzTargetListTunnelsSchema,
  type XAmzTargetListTunnels,
} from "../models/xamz-target-list-tunnels.js";
import { xAmzTargetOpenTunnelSchema, type XAmzTargetOpenTunnel } from "../models/xamz-target-open-tunnel.js";
import {
  xAmzTargetRotateTunnelAccessTokenSchema,
  type XAmzTargetRotateTunnelAccessToken,
} from "../models/xamz-target-rotate-tunnel-access-token.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Multicast Group With Fuota Task
   *
   * @remarks
   * Associate a multicast group with a FUOTA task.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateMulticastGroupWithFuotaTask2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateMulticastGroupWithFuotaTask2(
    request: Operations.AssociateMulticastGroupWithFuotaTask2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.AssociateMulticastGroupWithFuotaTask2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/fuota-tasks/{Id}/multicast-group"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fuotaTasksMulticastGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.AssociateMulticastGroupWithFuotaTask2Error,
      },
      options,
    );
  }

  /**
   * Associate Sbom With Package Version
   *
   * @remarks
   * Associates the selected software bill of materials (SBOM) with a specific software package
   * version. Requires permission to access the AssociateSbomWithPackageVersion action.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateSbomWithPackageVersionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateSbomWithPackageVersion(
    request: Operations.AssociateSbomWithPackageVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateSbomWithPackageVersionResponse, Operations.AssociateSbomWithPackageVersionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/packages/{packageName}/versions/{versionName}/sbom"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "packageName", value: request.packageName, schema: s.string() },
          { name: "versionName", value: request.versionName, schema: s.string() },
        ],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => packagesVersionsSbomRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateSbomWithPackageVersionResponseSchema },
        errorFactory: Operations.AssociateSbomWithPackageVersionError,
      },
      options,
    );
  }

  /**
   * Associate Wireless Device With Fuota Task
   *
   * @remarks
   * Associate a wireless device with a FUOTA task.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateWirelessDeviceWithFuotaTaskError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateWirelessDeviceWithFuotaTask(
    request: Operations.AssociateWirelessDeviceWithFuotaTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.AssociateWirelessDeviceWithFuotaTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/fuota-tasks/{Id}/wireless-device"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fuotaTasksWirelessDeviceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.AssociateWirelessDeviceWithFuotaTaskError,
      },
      options,
    );
  }

  /**
   * Associate Wireless Device With Multicast Group
   *
   * @remarks
   * Associates a wireless device with a multicast group.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateWirelessDeviceWithMulticastGroupError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateWirelessDeviceWithMulticastGroup(
    request: Operations.AssociateWirelessDeviceWithMulticastGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.AssociateWirelessDeviceWithMulticastGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/multicast-groups/{Id}/wireless-device"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => multicastGroupsWirelessDeviceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.AssociateWirelessDeviceWithMulticastGroupError,
      },
      options,
    );
  }

  /**
   * Close Tunnel
   *
   * @remarks
   * Closes a tunnel identified by the unique tunnel id. When a CloseTunnel request is received, we
   * close the WebSocket connections between the client and proxy server so no data can be
   * transmitted. Requires permission to access the CloseTunnel action.
   *
   * @returns Success
   *
   * @throws {@link Operations.CloseTunnelError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  closeTunnel(
    request: Operations.CloseTunnelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CloseTunnelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#CloseTunnel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CloseTunnelError,
      },
      options,
    );
  }

  /**
   * Delete Connection
   *
   * @remarks
   * Disconnects a connected MQTT client from Amazon Web Services IoT Core. When you disconnect a
   * client, Amazon Web Services IoT Core closes the client's network connection and optionally
   * cleans the session state. Requires permission to access the DeleteConnection action.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteConnectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConnection(
    request: Operations.DeleteConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteConnectionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.quaternary("/connections/{clientId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "clientId", value: request.clientId, schema: s.string() }],
        query: [
          { name: "cleanSession", value: request.cleanSession, schema: s.optional(s.boolean()) },
          { name: "preventWillMessage", value: request.preventWillMessage, schema: s.optional(s.boolean()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteConnectionError,
      },
      options,
    );
  }

  /**
   * Delete V2Logging Level
   *
   * @remarks
   * Deletes a logging level. Requires permission to access the DeleteV2LoggingLevel action.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteV2LoggingLevelError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteV2LoggingLevel(
    request: Operations.DeleteV2LoggingLevelRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteV2LoggingLevelError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2LoggingLevel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "targetType", value: request.targetType, schema: targetTypeVariantQipmwbSchema },
          { name: "targetName", value: request.targetName, schema: s.string() },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteV2LoggingLevelError,
      },
      options,
    );
  }

  /**
   * Deregister Wireless Device
   *
   * @remarks
   * Deregister a wireless device from AWS IoT Wireless.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeregisterWirelessDeviceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deregisterWirelessDevice(
    request: Operations.DeregisterWirelessDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeregisterWirelessDeviceError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/wireless-devices/{Identifier}/deregister"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [
          {
            name: "WirelessDeviceType",
            value: request.wirelessDeviceType,
            schema: s.optional(s.lazy(() => wirelessDeviceTypeSchema)),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeregisterWirelessDeviceError,
      },
      options,
    );
  }

  /**
   * Describe Encryption Configuration
   *
   * @remarks
   * Retrieves the encryption configuration for resources and data of your Amazon Web Services
   * account in Amazon Web Services IoT Core. For more information, see Data encryption at rest in
   * the Amazon Web Services IoT Core Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeEncryptionConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEncryptionConfiguration(
    options?: RequestOptions,
  ): ApiPromise<DescribeEncryptionConfigurationResponse, Operations.DescribeEncryptionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/encryption-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeEncryptionConfigurationResponseSchema },
        errorFactory: Operations.DescribeEncryptionConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Tunnel
   *
   * @remarks
   * Gets information about a tunnel identified by the unique tunnel id. Requires permission to
   * access the DescribeTunnel action.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeTunnelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTunnel(
    request: Operations.DescribeTunnelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeTunnelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#DescribeTunnel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeTunnelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeTunnelError,
      },
      options,
    );
  }

  /**
   * Disassociate Sbom From Package Version
   *
   * @remarks
   * Disassociates the selected software bill of materials (SBOM) from a specific software package
   * version. Requires permission to access the DisassociateSbomWithPackageVersion action.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateSbomFromPackageVersionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateSbomFromPackageVersion(
    request: Operations.DisassociateSbomFromPackageVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DisassociateSbomFromPackageVersionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/packages/{packageName}/versions/{versionName}/sbom"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "packageName", value: request.packageName, schema: s.string() },
          { name: "versionName", value: request.versionName, schema: s.string() },
        ],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DisassociateSbomFromPackageVersionError,
      },
      options,
    );
  }

  /**
   * Get Connection
   *
   * @remarks
   * Retrieves connection information for the specified MQTT client. Requires permission to access
   * the GetConnection action.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetConnectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConnection(
    request: Operations.GetConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConnectionResponse, Operations.GetConnectionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quaternary("/connections/{clientId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "clientId", value: request.clientId, schema: s.string() }],
        query: [
          {
            name: "includeSocketInformation",
            value: request.includeSocketInformation,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConnectionResponseSchema },
        errorFactory: Operations.GetConnectionError,
      },
      options,
    );
  }

  /**
   * Get Event Configuration By Resource Types
   *
   * @remarks
   * Get the event configuration based on resource types.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEventConfigurationByResourceTypesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEventConfigurationByResourceTypes(
    options?: RequestOptions,
  ): ApiPromise<
    GetEventConfigurationByResourceTypesResponse,
    Operations.GetEventConfigurationByResourceTypesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/event-configurations-resource-types"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEventConfigurationByResourceTypesResponseSchema },
        errorFactory: Operations.GetEventConfigurationByResourceTypesError,
      },
      options,
    );
  }

  /**
   * Get Metric Configuration
   *
   * @remarks
   * Get the metric configuration status for this AWS account.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetMetricConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMetricConfiguration(
    options?: RequestOptions,
  ): ApiPromise<GetMetricConfigurationResponse, Operations.GetMetricConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/metric-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMetricConfigurationResponseSchema },
        errorFactory: Operations.GetMetricConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Metrics
   *
   * @remarks
   * Get the summary metrics for this AWS account.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetMetricsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMetrics(
    request: Operations.GetMetricsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetMetricsResponse, Operations.GetMetricsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/metrics"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => metricsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: getMetricsResponseSchema },
        errorFactory: Operations.GetMetricsError,
      },
      options,
    );
  }

  /**
   * Get Package Configuration
   *
   * @remarks
   * Gets information about the specified software package's configuration. Requires permission to
   * access the GetPackageConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPackageConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPackageConfiguration(
    options?: RequestOptions,
  ): ApiPromise<GetPackageConfigurationResponse, Operations.GetPackageConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/package-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPackageConfigurationResponseSchema },
        errorFactory: Operations.GetPackageConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Position
   *
   * @remarks
   * Get the position information for a given resource. This action is no longer supported. Calls to
   * retrieve the position information should use the GetResourcePosition API operation instead.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPositionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getPosition(
    request: Operations.GetPositionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPositionResponse, Operations.GetPositionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/positions/{ResourceIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceIdentifier", value: request.resourceIdentifier, schema: s.string() }],
        query: [
          {
            name: "resourceType",
            value: request.resourceType,
            schema: resourceTypeAwsIoTOperationsApiSchema,
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPositionResponseSchema },
        errorFactory: Operations.GetPositionError,
      },
      options,
    );
  }

  /**
   * Get Position Estimate
   *
   * @remarks
   * Get estimated position information as a payload in GeoJSON format. The payload measurement data
   * is resolved using solvers that are provided by third-party vendors.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPositionEstimateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPositionEstimate(
    request: Operations.GetPositionEstimateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetPositionEstimateResponse, Operations.GetPositionEstimateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/position-estimate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => positionEstimateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getPositionEstimateResponseSchema },
        errorFactory: Operations.GetPositionEstimateError,
      },
      options,
    );
  }

  /**
   * Get Resource Position
   *
   * @remarks
   * Get the position information for a given wireless device or a wireless gateway resource. The
   * position information uses the World Geodetic System (WGS84).
   *
   * @returns Success
   *
   * @throws {@link Operations.GetResourcePositionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourcePosition(
    request: Operations.GetResourcePositionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetResourcePositionResponse, Operations.GetResourcePositionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/resource-positions/{ResourceIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceIdentifier", value: request.resourceIdentifier, schema: s.string() }],
        query: [
          {
            name: "resourceType",
            value: request.resourceType,
            schema: resourceTypeAwsIoTOperationsApiSchema,
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getResourcePositionResponseSchema },
        errorFactory: Operations.GetResourcePositionError,
      },
      options,
    );
  }

  /**
   * Get Retained Message
   *
   * @remarks
   * Gets the details of a single retained message for the specified topic. This action returns the
   * message payload of the retained message, which can incur messaging costs. To list only the
   * topic names of the retained messages, call ListRetainedMessages. Requires permission to access
   * the GetRetainedMessage action. For more information about messaging costs, see Amazon Web
   * Services IoT Core pricing - Messaging.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRetainedMessageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRetainedMessage(
    request: Operations.GetRetainedMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRetainedMessageResponse, Operations.GetRetainedMessageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quaternary("/retainedMessage/{topic}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "topic", value: request.topic, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRetainedMessageResponseSchema },
        errorFactory: Operations.GetRetainedMessageError,
      },
      options,
    );
  }

  /**
   * Get Service Endpoint
   *
   * @remarks
   * Gets the account-specific endpoint for Configuration and Update Server (CUPS) protocol or
   * LoRaWAN Network Server (LNS) connections.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetServiceEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getServiceEndpoint(
    request: Operations.GetServiceEndpointRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetServiceEndpointResponse, Operations.GetServiceEndpointError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/service-endpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "serviceType",
            value: request.serviceType,
            schema: s.optional(s.lazy(() => serviceTypeGetServiceEndpointSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getServiceEndpointResponseSchema },
        errorFactory: Operations.GetServiceEndpointError,
      },
      options,
    );
  }

  /**
   * Get Suite Run Report
   *
   * @remarks
   * Gets a report download link for a successful Device Advisor qualifying test suite run. Requires
   * permission to access the GetSuiteRunReport action.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSuiteRunReportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSuiteRunReport(
    request: Operations.GetSuiteRunReportRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSuiteRunReportResponse, Operations.GetSuiteRunReportError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quinary(
          "/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}/report",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "suiteDefinitionId", value: request.suiteDefinitionId, schema: s.string() },
          { name: "suiteRunId", value: request.suiteRunId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSuiteRunReportResponseSchema },
        errorFactory: Operations.GetSuiteRunReportError,
      },
      options,
    );
  }

  /**
   * Get Thing Connectivity Data
   *
   * @remarks
   * Retrieves the live connectivity status per device. If a device has never connected to IoT Core
   * or was disconnected for more than 1 hour before fleet indexing's thingConnectivityIndexingMode
   * was enabled, the response will have the connected field set to false with no additional session
   * details.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetThingConnectivityDataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getThingConnectivityData(
    request: Operations.GetThingConnectivityDataRequest,
    options?: RequestOptions,
  ): ApiPromise<GetThingConnectivityDataResponse, Operations.GetThingConnectivityDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/things/{thingName}/connectivity-data"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingsConnectivityDataRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getThingConnectivityDataResponseSchema },
        errorFactory: Operations.GetThingConnectivityDataError,
      },
      options,
    );
  }

  /**
   * Get V2Logging Options
   *
   * @remarks
   * Gets the fine grained logging options. Requires permission to access the GetV2LoggingOptions
   * action.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetV2LoggingOptionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getV2LoggingOptions(
    request: Operations.GetV2LoggingOptionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetV2LoggingOptionsResponse, Operations.GetV2LoggingOptionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2LoggingOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "verbose", value: request.verbose, schema: s.optional(s.boolean()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getV2LoggingOptionsResponseSchema },
        errorFactory: Operations.GetV2LoggingOptionsError,
      },
      options,
    );
  }

  /**
   * Get Wireless Device Statistics
   *
   * @remarks
   * Gets operating information about a wireless device.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetWirelessDeviceStatisticsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWirelessDeviceStatistics(
    request: Operations.GetWirelessDeviceStatisticsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetWirelessDeviceStatisticsResponse, Operations.GetWirelessDeviceStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless-devices/{WirelessDeviceId}/statistics"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "WirelessDeviceId", value: request.wirelessDeviceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWirelessDeviceStatisticsResponseSchema },
        errorFactory: Operations.GetWirelessDeviceStatisticsError,
      },
      options,
    );
  }

  /**
   * Get Wireless Gateway Firmware Information
   *
   * @remarks
   * Gets the firmware version and other information about a wireless gateway.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetWirelessGatewayFirmwareInformationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWirelessGatewayFirmwareInformation(
    request: Operations.GetWirelessGatewayFirmwareInformationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetWirelessGatewayFirmwareInformationResponse,
    Operations.GetWirelessGatewayFirmwareInformationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless-gateways/{Id}/firmware-information"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWirelessGatewayFirmwareInformationResponseSchema },
        errorFactory: Operations.GetWirelessGatewayFirmwareInformationError,
      },
      options,
    );
  }

  /**
   * Get Wireless Gateway Statistics
   *
   * @remarks
   * Gets operating information about a wireless gateway.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetWirelessGatewayStatisticsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWirelessGatewayStatistics(
    request: Operations.GetWirelessGatewayStatisticsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetWirelessGatewayStatisticsResponse, Operations.GetWirelessGatewayStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless-gateways/{WirelessGatewayId}/statistics"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "WirelessGatewayId", value: request.wirelessGatewayId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWirelessGatewayStatisticsResponseSchema },
        errorFactory: Operations.GetWirelessGatewayStatisticsError,
      },
      options,
    );
  }

  /**
   * List Named Shadows For Thing
   *
   * @remarks
   * Lists the shadows for the specified thing. Requires permission to access the
   * ListNamedShadowsForThing action.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListNamedShadowsForThingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listNamedShadowsForThing(
    request: Operations.ListNamedShadowsForThingRequest,
    options?: RequestOptions,
  ): ApiPromise<ListNamedShadowsForThingResponse, Operations.ListNamedShadowsForThingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quaternary("/api/things/shadow/ListNamedShadowsForThing/{thingName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listNamedShadowsForThingResponseSchema },
        errorFactory: Operations.ListNamedShadowsForThingError,
      },
      options,
    );
  }

  /**
   * List Retained Messages
   *
   * @remarks
   * Lists summary information about the retained messages stored for the account. This action
   * returns only the topic names of the retained messages. It doesn't return any message payloads.
   * Although this action doesn't return a message payload, it can still incur messaging costs. To
   * get the message payload of a retained message, call GetRetainedMessage with the topic name of
   * the retained message. Requires permission to access the ListRetainedMessages action. For more
   * information about messaging costs, see Amazon Web Services IoT Core pricing - Messaging.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRetainedMessagesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRetainedMessages(
    request: Operations.ListRetainedMessagesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListRetainedMessagesResponse, Operations.ListRetainedMessagesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quaternary("/retainedMessage"),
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
        success: { kind: "json", schema: listRetainedMessagesResponseSchema },
        errorFactory: Operations.ListRetainedMessagesError,
      },
      options,
    );
  }

  /**
   * List Sbom Validation Results
   *
   * @remarks
   * The validation results for all software bill of materials (SBOM) attached to a specific
   * software package version. Requires permission to access the ListSbomValidationResults action.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSbomValidationResultsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSbomValidationResults(
    request: Operations.ListSbomValidationResultsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSbomValidationResultsResponse, Operations.ListSbomValidationResultsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/packages/{packageName}/versions/{versionName}/sbom-validation-results",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "packageName", value: request.packageName, schema: s.string() },
          { name: "versionName", value: request.versionName, schema: s.string() },
        ],
        query: [
          {
            name: "validationResult",
            value: request.validationResult,
            schema: s.optional(s.lazy(() => validationResultListSbomValidationResultsSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSbomValidationResultsResponseSchema },
        errorFactory: Operations.ListSbomValidationResultsError,
      },
      options,
    );
  }

  /**
   * List Subscriptions
   *
   * @remarks
   * Returns a list of all subscriptions for MQTT clients with active sessions, including offline
   * clients with persistent sessions. Requires permission to access the ListSubscriptions action.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSubscriptionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSubscriptions(
    request: Operations.ListSubscriptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSubscriptionsResponse, Operations.ListSubscriptionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quaternary("/connections/{clientId}/subscriptions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "clientId", value: request.clientId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSubscriptionsResponseSchema },
        errorFactory: Operations.ListSubscriptionsError,
      },
      options,
    );
  }

  /**
   * List Thing Principals V2
   *
   * @remarks
   * Lists the principals associated with the specified thing. A principal can be an X.509
   * certificate or an Amazon Cognito ID. Requires permission to access the ListThingPrincipals
   * action.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListThingPrincipalsV2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThingPrincipalsV2(
    request: Operations.ListThingPrincipalsV2Request,
    options?: RequestOptions,
  ): ApiPromise<ListThingPrincipalsV2Response, Operations.ListThingPrincipalsV2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things/{thingName}/principals-v2"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "thingPrincipalType",
            value: request.thingPrincipalType,
            schema: s.optional(s.lazy(() => thingPrincipalTypeListThingPrincipalsV2Schema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThingPrincipalsV2ResponseSchema },
        errorFactory: Operations.ListThingPrincipalsV2Error,
      },
      options,
    );
  }

  /**
   * List Tunnels
   *
   * @remarks
   * List all tunnels for an Amazon Web Services account. Tunnels are listed by creation time in
   * descending order, newer tunnels will be listed before older tunnels. Requires permission to
   * access the ListTunnels action.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTunnels(
    request: Operations.ListTunnelsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#ListTunnels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTunnelsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List V2Logging Levels
   *
   * @remarks
   * Lists logging levels. Requires permission to access the ListV2LoggingLevels action.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListV2LoggingLevelsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listV2LoggingLevels(
    request: Operations.ListV2LoggingLevelsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListV2LoggingLevelsResponse, Operations.ListV2LoggingLevelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2LoggingLevel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "targetType",
            value: request.targetType,
            schema: s.optional(s.lazy(() => targetTypeVariantQipmwbSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listV2LoggingLevelsResponseSchema },
        errorFactory: Operations.ListV2LoggingLevelsError,
      },
      options,
    );
  }

  /**
   * List Wireless Device Import Tasks
   *
   * @remarks
   * List of import tasks and summary information of onboarding status of devices in each import
   * task.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListWirelessDeviceImportTasksError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWirelessDeviceImportTasks(
    request: Operations.ListWirelessDeviceImportTasksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListWirelessDeviceImportTasksResponse, Operations.ListWirelessDeviceImportTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless_device_import_tasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listWirelessDeviceImportTasksResponseSchema },
        errorFactory: Operations.ListWirelessDeviceImportTasksError,
      },
      options,
    );
  }

  /**
   * Open Tunnel
   *
   * @remarks
   * Creates a new tunnel, and returns two client access tokens for clients to use to connect to the
   * IoT Secure Tunneling proxy server. Requires permission to access the OpenTunnel action.
   *
   * @returns Success
   *
   * @throws {@link Operations.OpenTunnelError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  openTunnel(
    request: Operations.OpenTunnelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.OpenTunnelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#OpenTunnel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetOpenTunnelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.OpenTunnelError,
      },
      options,
    );
  }

  /**
   * Publish
   *
   * @remarks
   * Publishes an MQTT message. Requires permission to access the Publish action. For more
   * information about MQTT messages, see MQTT Protocol in the IoT Developer Guide. For more
   * information about messaging costs, see Amazon Web Services IoT Core pricing - Messaging.
   *
   * @returns Success
   *
   * @throws {@link Operations.PublishError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  publish(
    request: Operations.PublishRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.PublishError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/topics/{topic}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "topic", value: request.topic, schema: s.string() }],
        query: [
          { name: "qos", value: request.qos, schema: s.optional(s.int()) },
          { name: "retain", value: request.retain, schema: s.optional(s.boolean()) },
          { name: "contentType", value: request.contentTypeQuery, schema: s.optional(s.string()) },
          { name: "responseTopic", value: request.responseTopic, schema: s.optional(s.string()) },
          { name: "messageExpiry", value: request.messageExpiry, schema: s.optional(s.int()) },
        ],
        headers: [
          {
            name: "x-amz-mqtt5-user-properties",
            value: request.xAmzMqtt5UserProperties,
            schema: s.optional(s.string()),
          },
          {
            name: "x-amz-mqtt5-payload-format-indicator",
            value: request.xAmzMqtt5PayloadFormatIndicator,
            schema: s.optional(s.lazy(() => xAmzMqtt5PayloadFormatIndicatorSchema)),
          },
          {
            name: "x-amz-mqtt5-correlation-data",
            value: request.xAmzMqtt5CorrelationData,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: s.optional(s.string()) },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.PublishError,
      },
      options,
    );
  }

  /**
   * Rotate Tunnel Access Token
   *
   * @remarks
   * Revokes the current client access token (CAT) and returns new CAT for clients to use when
   * reconnecting to secure tunneling to access the same tunnel. Requires permission to access the
   * RotateTunnelAccessToken action. Rotating the CAT doesn't extend the tunnel duration. For
   * example, say the tunnel duration is 12 hours and the tunnel has already been open for 4 hours.
   * When you rotate the access tokens, the new tokens that are generated can only be used for the
   * remaining 8 hours.
   *
   * @returns Success
   *
   * @throws {@link Operations.RotateTunnelAccessTokenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rotateTunnelAccessToken(
    request: Operations.RotateTunnelAccessTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RotateTunnelAccessTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#RotateTunnelAccessToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRotateTunnelAccessTokenSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RotateTunnelAccessTokenError,
      },
      options,
    );
  }

  /**
   * Send Direct Message
   *
   * @remarks
   * Sends an MQTT message directly to a specific client identified by its client ID.
   * SendDirectMessage targets a single client ID. The receiving client does not need to subscribe
   * to the topic, but the receiver's policy must allow iot:Receive on the specified topic. Requires
   * permission to access the SendDirectMessage action. For more information about messaging costs,
   * see Amazon Web Services IoT Core pricing.
   *
   * @returns Success
   *
   * @throws {@link Operations.SendDirectMessageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendDirectMessage(
    request: Operations.SendDirectMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<SendDirectMessageResponse, Operations.SendDirectMessageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/connections/{clientId}/messages"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "clientId", value: request.clientId, schema: s.string() }],
        query: [
          { name: "topic", value: request.topic, schema: s.string() },
          { name: "contentType", value: request.contentTypeQuery, schema: s.optional(s.string()) },
          { name: "responseTopic", value: request.responseTopic, schema: s.optional(s.string()) },
          { name: "confirmation", value: request.confirmation, schema: s.optional(s.boolean()) },
          { name: "timeout", value: request.timeout, schema: s.optional(s.int()) },
        ],
        headers: [
          {
            name: "x-amz-mqtt5-user-properties",
            value: request.xAmzMqtt5UserProperties,
            schema: s.optional(s.string()),
          },
          {
            name: "x-amz-mqtt5-payload-format-indicator",
            value: request.xAmzMqtt5PayloadFormatIndicator,
            schema: s.optional(s.lazy(() => xAmzMqtt5PayloadFormatIndicatorSchema)),
          },
          {
            name: "x-amz-mqtt5-correlation-data",
            value: request.xAmzMqtt5CorrelationData,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: s.optional(s.string()) },
      },
      {
        success: { kind: "json", schema: sendDirectMessageResponseSchema },
        errorFactory: Operations.SendDirectMessageError,
      },
      options,
    );
  }

  /**
   * Set V2Logging Level
   *
   * @remarks
   * Sets the logging level. Requires permission to access the SetV2LoggingLevel action.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetV2LoggingLevelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setV2LoggingLevel(
    request: Operations.SetV2LoggingLevelRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, Operations.SetV2LoggingLevelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2LoggingLevel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2LoggingLevelRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.SetV2LoggingLevelError,
      },
      options,
    );
  }

  /**
   * Set V2Logging Options
   *
   * @remarks
   * Sets the logging options for the V2 logging service. Requires permission to access the
   * SetV2LoggingOptions action.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetV2LoggingOptionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setV2LoggingOptions(
    request: Operations.SetV2LoggingOptionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, Operations.SetV2LoggingOptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2LoggingOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2LoggingOptionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.SetV2LoggingOptionsError,
      },
      options,
    );
  }

  /**
   * Start Bulk Associate Wireless Device With Multicast Group
   *
   * @remarks
   * Starts a bulk association of all qualifying wireless devices with a multicast group.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartBulkAssociateWirelessDeviceWithMulticastGroupError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startBulkAssociateWirelessDeviceWithMulticastGroup(
    request: Operations.StartBulkAssociateWirelessDeviceWithMulticastGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.StartBulkAssociateWirelessDeviceWithMulticastGroupError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/multicast-groups/{Id}/bulk"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => multicastGroupsBulkRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.StartBulkAssociateWirelessDeviceWithMulticastGroupError,
      },
      options,
    );
  }

  /**
   * Start Bulk Disassociate Wireless Device From Multicast Group
   *
   * @remarks
   * Starts a bulk disassociatin of all qualifying wireless devices from a multicast group.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartBulkDisassociateWirelessDeviceFromMulticastGroupError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startBulkDisassociateWirelessDeviceFromMulticastGroup(
    request: Operations.StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Operations.StartBulkDisassociateWirelessDeviceFromMulticastGroupError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/multicast-groups/{Id}/bulk"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => multicastGroupsBulkRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.StartBulkDisassociateWirelessDeviceFromMulticastGroupError,
      },
      options,
    );
  }

  /**
   * Start Single Wireless Device Import Task
   *
   * @remarks
   * Start import task for a single wireless device.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartSingleWirelessDeviceImportTaskError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startSingleWirelessDeviceImportTask(
    request: Operations.StartSingleWirelessDeviceImportTaskRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    StartSingleWirelessDeviceImportTaskResponse,
    Operations.StartSingleWirelessDeviceImportTaskError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/wireless_single_device_import_task"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => wirelessSingleDeviceImportTaskRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startSingleWirelessDeviceImportTaskResponseSchema },
        errorFactory: Operations.StartSingleWirelessDeviceImportTaskError,
      },
      options,
    );
  }

  /**
   * Stop Suite Run
   *
   * @remarks
   * Stops a Device Advisor test suite run that is currently running. Requires permission to access
   * the StopSuiteRun action.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopSuiteRunError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopSuiteRun(
    request: Operations.StopSuiteRunRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.StopSuiteRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quinary(
          "/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}/stop",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "suiteDefinitionId", value: request.suiteDefinitionId, schema: s.string() },
          { name: "suiteRunId", value: request.suiteRunId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.StopSuiteRunError,
      },
      options,
    );
  }

  /**
   * Test Wireless Device
   *
   * @remarks
   * Simulates a provisioned device by sending an uplink data payload of Hello.
   *
   * @returns Success
   *
   * @throws {@link Operations.TestWirelessDeviceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  testWirelessDevice(
    request: Operations.TestWirelessDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<TestWirelessDeviceResponse, Operations.TestWirelessDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/wireless-devices/{Id}/test"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: testWirelessDeviceResponseSchema },
        errorFactory: Operations.TestWirelessDeviceError,
      },
      options,
    );
  }

  /**
   * Update Encryption Configuration
   *
   * @remarks
   * Updates the encryption configuration. By default, Amazon Web Services IoT Core encrypts your
   * data at rest using Amazon Web Services owned keys. Amazon Web Services IoT Core also supports
   * symmetric customer managed keys from Key Management Service (KMS). With customer managed keys,
   * you create, own, and manage the KMS keys in your Amazon Web Services account. Before using this
   * API, you must set up permissions for Amazon Web Services IoT Core to access KMS. For more
   * information, see Data encryption at rest in the Amazon Web Services IoT Core Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateEncryptionConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEncryptionConfiguration(
    request: Operations.UpdateEncryptionConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdateEncryptionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/encryption-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => encryptionConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdateEncryptionConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Event Configuration By Resource Types
   *
   * @remarks
   * Update the event configuration based on resource types.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateEventConfigurationByResourceTypesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEventConfigurationByResourceTypes(
    request: Operations.UpdateEventConfigurationByResourceTypesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdateEventConfigurationByResourceTypesError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/event-configurations-resource-types"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getEventConfigurationByResourceTypesResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdateEventConfigurationByResourceTypesError,
      },
      options,
    );
  }

  /**
   * Update Metric Configuration
   *
   * @remarks
   * Update the summary metric configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateMetricConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateMetricConfiguration(
    request: Operations.UpdateMetricConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdateMetricConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/metric-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getMetricConfigurationResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdateMetricConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Package Configuration
   *
   * @remarks
   * Updates the software package configuration. Requires permission to access the
   * UpdatePackageConfiguration and iam:PassRole actions.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdatePackageConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePackageConfiguration(
    request: Operations.UpdatePackageConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdatePackageConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/package-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getPackageConfigurationResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdatePackageConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Position
   *
   * @remarks
   * Update the position information of a resource. This action is no longer supported. Calls to
   * update the position information should use the UpdateResourcePosition API operation instead.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdatePositionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  updatePosition(
    request: Operations.UpdatePositionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdatePositionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/positions/{ResourceIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceIdentifier", value: request.resourceIdentifier, schema: s.string() }],
        query: [
          {
            name: "resourceType",
            value: request.resourceType,
            schema: resourceTypeAwsIoTOperationsApiSchema,
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => positionsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdatePositionError,
      },
      options,
    );
  }

  /**
   * Update Resource Position
   *
   * @remarks
   * Update the position information of a given wireless device or a wireless gateway resource. The
   * position coordinates are based on the World Geodetic System (WGS84).
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateResourcePositionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateResourcePosition(
    request: Operations.UpdateResourcePositionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdateResourcePositionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/resource-positions/{ResourceIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceIdentifier", value: request.resourceIdentifier, schema: s.string() }],
        query: [
          {
            name: "resourceType",
            value: request.resourceType,
            schema: resourceTypeAwsIoTOperationsApiSchema,
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.string()) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdateResourcePositionError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AssociateMulticastGroupWithFuotaTask2Request = {
    id: string;
    body?: FuotaTasksMulticastGroupRequest;
  };

  export class AssociateMulticastGroupWithFuotaTask2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateMulticastGroupWithFuotaTask2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type AssociateSbomWithPackageVersionRequest = {
    /** The name of the new software package. */
    packageName: string;
    /** The name of the new package version. */
    versionName: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
    body?: PackagesVersionsSbomRequest;
  };

  export class AssociateSbomWithPackageVersionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateSbomWithPackageVersionError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type AssociateWirelessDeviceWithFuotaTaskRequest = {
    id: string;
    body?: FuotaTasksWirelessDeviceRequest;
  };

  export class AssociateWirelessDeviceWithFuotaTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateWirelessDeviceWithFuotaTaskError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type AssociateWirelessDeviceWithMulticastGroupRequest = {
    id: string;
    body?: MulticastGroupsWirelessDeviceRequest;
  };

  export class AssociateWirelessDeviceWithMulticastGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateWirelessDeviceWithMulticastGroupError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type CloseTunnelRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class CloseTunnelError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CloseTunnelError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteConnectionRequest = {
    /**
     * The unique identifier of the MQTT client to disconnect. The client ID can't start with a
     * dollar sign ($). MQTT client IDs must be URL encoded (percent-encoded) when they contain
     * characters that are not valid in HTTP requests, such as spaces, forward slashes (/), and
     * UTF-8 characters.
     */
    clientId: string;
    /**
     * Specifies whether to remove the client's persistent session state when disconnecting. Set to
     * TRUE to delete all session information, including subscriptions and queued messages. Set to
     * FALSE to preserve the session state for persistent sessions. For clean sessions this
     * parameter will be ignored. By default, this is set to FALSE (preserves the session state).
     */
    cleanSession?: boolean;
    /**
     * Controls if Amazon Web Services IoT Core publishes the client's Last Will and Testament (LWT)
     * message upon disconnection. Set to TRUE to prevent publishing the LWT message. Set to FALSE
     * to ensure that LWT is published. By default, this is set to FALSE (LWT message is published).
     */
    preventWillMessage?: boolean;
  };

  export class DeleteConnectionError extends ApiError {
    declare readonly payload:
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectionError> = [
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteV2LoggingLevelRequest = {
    /**
     * The type of resource for which you are configuring logging. Must be DEFAULT, THING_GROUP,
     * CLIENT_ID, SOURCE_IP, or PRINCIPAL_ID.
     */
    targetType: TargetTypeVariantQipmwb;
    /** The name of the resource for which you are configuring logging. */
    targetName: string;
  };

  export class DeleteV2LoggingLevelError extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteV2LoggingLevelError> = [
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }

  export type DeregisterWirelessDeviceRequest = {
    /** The identifier of the wireless device to deregister from AWS IoT Wireless. */
    identifier: string;
    /**
     * The type of wireless device to deregister from AWS IoT Wireless, which can be LoRaWAN or
     * Sidewalk.
     */
    wirelessDeviceType?: WirelessDeviceType;
  };

  export class DeregisterWirelessDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterWirelessDeviceError> = [
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export class DescribeEncryptionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEncryptionConfigurationError> = [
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
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type DescribeTunnelRequestParams = {
    xAmzTarget: XAmzTargetDescribeTunnel;
  };

  export class DescribeTunnelError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTunnelError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateSbomFromPackageVersionRequest = {
    /** The name of the new software package. */
    packageName: string;
    /** The name of the new package version. */
    versionName: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
  };

  export class DisassociateSbomFromPackageVersionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateSbomFromPackageVersionError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetConnectionRequest = {
    /**
     * The unique identifier of the MQTT client to retrieve connection information. The client ID
     * can't start with a dollar sign ($). MQTT client IDs must be URL encoded (percent-encoded)
     * when they contain characters that are not valid in HTTP requests, such as spaces, forward
     * slashes (/), and UTF-8 characters.
     */
    clientId: string;
    /**
     * Specifies if socket information (sourcePort, targetPort, sourceIp, targetIp) should be
     * included in the GetConnection response. Set to TRUE to include socket information. Set to
     * FALSE to omit socket information. By default, this is set to FALSE. See the developer guide
     * for how to authorize this parameter.
     */
    includeSocketInformation?: boolean;
  };

  export class GetConnectionError extends ApiError {
    declare readonly payload:
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectionError> = [
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export class GetEventConfigurationByResourceTypesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventConfigurationByResourceTypesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
    ];
  }

  export class GetMetricConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMetricConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type GetMetricsRequest = {
    body?: MetricsRequest;
  };

  export class GetMetricsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMetricsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export class GetPackageConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPackageConfigurationError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetPositionRequest = {
    /** Resource identifier used to retrieve the position information. */
    resourceIdentifier: string;
    /** Resource type of the resource for which position information is retrieved. */
    resourceType: ResourceTypeAwsIoTOperationsApi;
  };

  export class GetPositionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPositionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type GetPositionEstimateRequest = {
    body?: PositionEstimateRequest;
  };

  export class GetPositionEstimateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPositionEstimateError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type GetResourcePositionRequest = {
    /**
     * The identifier of the resource for which position information is retrieved. It can be the
     * wireless device ID or the wireless gateway ID, depending on the resource type.
     */
    resourceIdentifier: string;
    /**
     * The type of resource for which position information is retrieved, which can be a wireless
     * device or a wireless gateway.
     */
    resourceType: ResourceTypeAwsIoTOperationsApi;
  };

  export class GetResourcePositionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourcePositionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type GetRetainedMessageRequest = {
    /** The topic name of the retained message to retrieve. */
    topic: string;
  };

  export class GetRetainedMessageError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"methodNotAllowedException", MethodNotAllowedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRetainedMessageError> = [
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
        on: 405,
        kind: "methodNotAllowedException",
        decode: { kind: "json", schema: methodNotAllowedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetServiceEndpointRequest = {
    /**
     * The service type for which to get endpoint information about. Can be CUPS for the
     * Configuration and Update Server endpoint, or LNS for the LoRaWAN Network Server endpoint.
     */
    serviceType?: ServiceTypeGetServiceEndpoint;
  };

  export class GetServiceEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetServiceEndpointError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type GetSuiteRunReportRequest = {
    /** Suite definition ID of the test suite. */
    suiteDefinitionId: string;
    /** Suite run ID of the test suite run. */
    suiteRunId: string;
  };

  export class GetSuiteRunReportError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotdeviceadvisorInternalServerException", ApiIotdeviceadvisorInternalServerException>
      | Declared<"apiIotdeviceadvisorResourceNotFoundException", ApiIotdeviceadvisorResourceNotFoundException>
      | Declared<"apiIotdeviceadvisorValidationException", ApiIotdeviceadvisorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSuiteRunReportError> = [
      {
        on: 500,
        kind: "apiIotdeviceadvisorInternalServerException",
        decode: { kind: "json", schema: apiIotdeviceadvisorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotdeviceadvisorResourceNotFoundException",
        decode: { kind: "json", schema: apiIotdeviceadvisorResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotdeviceadvisorValidationException",
        decode: { kind: "json", schema: apiIotdeviceadvisorValidationExceptionSchema },
      },
    ];
  }

  export type GetThingConnectivityDataRequest = {
    /** The name of your IoT thing. */
    thingName: string;
    body?: ThingsConnectivityDataRequest;
  };

  export class GetThingConnectivityDataError extends ApiError {
    declare readonly payload:
      | Declared<"indexNotReadyException", IndexNotReadyException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetThingConnectivityDataError> = [
      {
        on: 400,
        kind: "indexNotReadyException",
        decode: { kind: "json", schema: indexNotReadyExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetV2LoggingOptionsRequest = {
    /**
     * The flag is used to get all the event types and their respective configuration that
     * event-based logging supports.
     */
    verbose?: boolean;
  };

  export class GetV2LoggingOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"notConfiguredException", NotConfiguredException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV2LoggingOptionsError> = [
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 404,
        kind: "notConfiguredException",
        decode: { kind: "json", schema: notConfiguredExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }

  export type GetWirelessDeviceStatisticsRequest = {
    /** The ID of the wireless device for which to get the data. */
    wirelessDeviceId: string;
  };

  export class GetWirelessDeviceStatisticsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWirelessDeviceStatisticsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type GetWirelessGatewayFirmwareInformationRequest = {
    /** The ID of the resource to get. */
    id: string;
  };

  export class GetWirelessGatewayFirmwareInformationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWirelessGatewayFirmwareInformationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type GetWirelessGatewayStatisticsRequest = {
    /** The ID of the wireless gateway for which to get the data. */
    wirelessGatewayId: string;
  };

  export class GetWirelessGatewayStatisticsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWirelessGatewayStatisticsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type ListNamedShadowsForThingRequest = {
    /** The name of the thing. */
    thingName: string;
    /** The token to retrieve the next set of results. */
    nextToken?: string;
    /** The result page size. */
    pageSize?: number;
  };

  export class ListNamedShadowsForThingError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"methodNotAllowedException", MethodNotAllowedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNamedShadowsForThingError> = [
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
        on: 405,
        kind: "methodNotAllowedException",
        decode: { kind: "json", schema: methodNotAllowedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListRetainedMessagesRequest = {
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
  };

  export class ListRetainedMessagesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"methodNotAllowedException", MethodNotAllowedException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRetainedMessagesError> = [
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
        on: 405,
        kind: "methodNotAllowedException",
        decode: { kind: "json", schema: methodNotAllowedExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListSbomValidationResultsRequest = {
    /** The name of the new software package. */
    packageName: string;
    /** The name of the new package version. */
    versionName: string;
    /** The end result of the */
    validationResult?: ValidationResultListSbomValidationResults;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /**
     * A token that can be used to retrieve the next set of results, or null if there are no
     * additional results.
     */
    nextToken?: string;
  };

  export class ListSbomValidationResultsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSbomValidationResultsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListSubscriptionsRequest = {
    /**
     * The unique identifier of the MQTT client to list subscriptions for. The client ID can't start
     * with a dollar sign ($). MQTT client IDs must be URL encoded (percent-encoded) when they
     * contain characters that are not valid in HTTP requests, such as spaces, forward slashes (/),
     * and UTF-8 characters.
     */
    clientId: string;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /**
     * The maximum number of subscriptions to return in a single request. By default, this is set to
     * 20.
     */
    maxResults?: number;
  };

  export class ListSubscriptionsError extends ApiError {
    declare readonly payload:
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSubscriptionsError> = [
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListThingPrincipalsV2Request = {
    /** The name of the thing. */
    thingName: string;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
    /**
     * The type of the relation you want to filter in the response. If no value is provided in this
     * field, the response will list all principals, including both the EXCLUSIVE_THING and
     * NON_EXCLUSIVE_THING attachment types. EXCLUSIVE_THING - Attaches the specified principal to
     * the specified thing, exclusively. The thing will be the only thing that’s attached to the
     * principal. NON_EXCLUSIVE_THING - Attaches the specified principal to the specified thing.
     * Multiple things can be attached to the principal.
     */
    thingPrincipalType?: ThingPrincipalTypeListThingPrincipalsV2;
  };

  export class ListThingPrincipalsV2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingPrincipalsV2Error> = [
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
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListTunnelsRequestParams = {
    xAmzTarget: XAmzTargetListTunnels;
  };

  export type ListV2LoggingLevelsRequest = {
    /**
     * The type of resource for which you are configuring logging. Must be DEFAULT, THING_GROUP,
     * CLIENT_ID, SOURCE_IP, or PRINCIPAL_ID.
     */
    targetType?: TargetTypeVariantQipmwb;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
  };

  export class ListV2LoggingLevelsError extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"notConfiguredException", NotConfiguredException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListV2LoggingLevelsError> = [
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "notConfiguredException",
        decode: { kind: "json", schema: notConfiguredExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }

  export type ListWirelessDeviceImportTasksRequest = {
    maxResults?: number;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
  };

  export class ListWirelessDeviceImportTasksError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWirelessDeviceImportTasksError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type OpenTunnelRequestParams = {
    xAmzTarget: XAmzTargetOpenTunnel;
  };

  export class OpenTunnelError extends ApiError {
    declare readonly payload: Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<OpenTunnelError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type PublishRequest = {
    /** The name of the MQTT topic. */
    topic: string;
    /** The Quality of Service (QoS) level. The default QoS level is 0. */
    qos?: number;
    /**
     * A Boolean value that determines whether to set the RETAIN flag when the message is published.
     * Setting the RETAIN flag causes the message to be retained and sent to new subscribers to the
     * topic. Valid values: true | false Default value: false
     */
    retain?: boolean;
    /** A UTF-8 encoded string that describes the content of the publishing message. */
    contentTypeQuery?: string;
    /**
     * A UTF-8 encoded string that's used as the topic name for a response message. The response
     * topic is used to describe the topic which the receiver should publish to as part of the
     * request-response flow. The topic must not contain wildcard characters.
     */
    responseTopic?: string;
    /**
     * A user-defined integer value that represents the message expiry interval in seconds. If
     * absent, the message doesn't expire. For more information about the limits of messageExpiry,
     * see Amazon Web Services IoT Core message broker and protocol limits and quotas from the
     * Amazon Web Services Reference Guide.
     */
    messageExpiry?: number;
    /**
     * A JSON string that contains an array of JSON objects. If you don’t use Amazon Web Services
     * SDK or CLI, you must encode the JSON string to base64 format before adding it to the HTTP
     * header. userProperties is an HTTP header value in the API. The following example
     * userProperties parameter is a JSON string which represents two User Properties. Note that it
     * needs to be base64-encoded: [{"deviceName": "alpha"}, {"deviceCnt": "45"}]
     */
    xAmzMqtt5UserProperties?: string;
    /**
     * An Enum string value that indicates whether the payload is formatted as UTF-8.
     * payloadFormatIndicator is an HTTP header value in the API.
     */
    xAmzMqtt5PayloadFormatIndicator?: XAmzMqtt5PayloadFormatIndicator;
    /**
     * The base64-encoded binary data used by the sender of the request message to identify which
     * request the response message is for when it's received. correlationData is an HTTP header
     * value in the API.
     */
    xAmzMqtt5CorrelationData?: string;
    body?: string;
  };

  export class PublishError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"methodNotAllowedException", MethodNotAllowedException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PublishError> = [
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
        on: 405,
        kind: "methodNotAllowedException",
        decode: { kind: "json", schema: methodNotAllowedExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type RotateTunnelAccessTokenRequestParams = {
    xAmzTarget: XAmzTargetRotateTunnelAccessToken;
  };

  export class RotateTunnelAccessTokenError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RotateTunnelAccessTokenError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type SendDirectMessageRequest = {
    /**
     * The unique identifier of the MQTT client to send the message to. Client IDs must not exceed
     * 128 characters and can't start with a dollar sign ($). MQTT client IDs must be URL encoded
     * (percent-encoded) when they contain characters that are not valid in HTTP requests, such as
     * spaces, forward slashes (/), and UTF-8 characters. For more information, see Amazon Web
     * Services IoT Core message broker and protocol limits and quotas.
     */
    clientId: string;
    /**
     * The topic of the outbound MQTT Publish message to the receiving client. For more information,
     * see Amazon Web Services IoT Core message broker and protocol limits and quotas.
     */
    topic: string;
    /**
     * The MQTT5 content type property forwarded to the receiving client (for example,
     * application/json).
     */
    contentTypeQuery?: string;
    /**
     * A UTF-8 encoded string that's used as the topic name for a response message. The response
     * topic describes the topic which the receiver should publish to as part of the
     * request-response flow. The topic must not contain wildcard characters. For more information,
     * see Amazon Web Services IoT Core message broker and protocol limits and quotas.
     */
    responseTopic?: string;
    /**
     * A Boolean value that specifies whether to wait for delivery confirmation from the receiving
     * client. When set to true, the API delivers the message at QoS 1 and waits for the client to
     * send a delivery confirmation (PUBACK) before returning a successful response. If delivery
     * confirmation is not received within the specified timeout period, the API returns HTTP 504.
     * When set to false, the API delivers the message at QoS 0 and returns after Amazon Web
     * Services IoT Core attempts to deliver the message. Valid values: true | false Default value:
     * false
     */
    confirmation?: boolean;
    /**
     * An integer that represents the maximum time, in seconds, to wait for a delivery confirmation
     * (PUBACK) from the receiving client after the message has been delivered. This parameter is
     * only used when confirmation is set to true. If confirmation is false, this parameter is
     * ignored. The total API response time may be higher than this value due to internal
     * processing. Set your HTTP client timeout to a value greater than this parameter. Valid range:
     * 1 to 15 seconds. Default value: 5 seconds.
     */
    timeout?: number;
    /**
     * A JSON string that contains an array of JSON objects. If you don't use Amazon Web Services
     * SDK or CLI, you must encode the JSON string to base64 format before adding it to the HTTP
     * header. userProperties is an HTTP header value in the API. For MQTT 3.1.1 clients, user
     * properties are silently dropped. The following example userProperties parameter is a JSON
     * string which represents two User Properties. Note that it needs to be base64-encoded:
     * [{"deviceName": "alpha"}, {"deviceCnt": "45"}]
     */
    xAmzMqtt5UserProperties?: string;
    /**
     * An Enum string value that indicates whether the payload is formatted as UTF-8.
     * payloadFormatIndicator is an HTTP header value in the API.
     */
    xAmzMqtt5PayloadFormatIndicator?: XAmzMqtt5PayloadFormatIndicator;
    /**
     * The base64-encoded binary data used by the sender of the request message to identify which
     * request the response message is for when it's received. correlationData is an HTTP header
     * value in the API.
     */
    xAmzMqtt5CorrelationData?: string;
    body?: string;
  };

  export class SendDirectMessageError extends ApiError {
    declare readonly payload:
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"requestEntityTooLargeException", RequestEntityTooLargeException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendDirectMessageError> = [
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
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
        on: 413,
        kind: "requestEntityTooLargeException",
        decode: { kind: "json", schema: requestEntityTooLargeExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type SetV2LoggingLevelRequest = {
    body?: V2LoggingLevelRequest;
  };

  export class SetV2LoggingLevelError extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notConfiguredException", NotConfiguredException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetV2LoggingLevelError> = [
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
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
        on: 404,
        kind: "notConfiguredException",
        decode: { kind: "json", schema: notConfiguredExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }

  export type SetV2LoggingOptionsRequest = {
    body?: V2LoggingOptionsRequest;
  };

  export class SetV2LoggingOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetV2LoggingOptionsError> = [
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }

  export type StartBulkAssociateWirelessDeviceWithMulticastGroupRequest = {
    id: string;
    body?: MulticastGroupsBulkRequest;
  };

  export class StartBulkAssociateWirelessDeviceWithMulticastGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartBulkAssociateWirelessDeviceWithMulticastGroupError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest = {
    id: string;
    body?: MulticastGroupsBulkRequest;
  };

  export class StartBulkDisassociateWirelessDeviceFromMulticastGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartBulkDisassociateWirelessDeviceFromMulticastGroupError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type StartSingleWirelessDeviceImportTaskRequest = {
    body?: WirelessSingleDeviceImportTaskRequest;
  };

  export class StartSingleWirelessDeviceImportTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartSingleWirelessDeviceImportTaskError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type StopSuiteRunRequest = {
    /** Suite definition ID of the test suite run to be stopped. */
    suiteDefinitionId: string;
    /** Suite run ID of the test suite run to be stopped. */
    suiteRunId: string;
  };

  export class StopSuiteRunError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotdeviceadvisorInternalServerException", ApiIotdeviceadvisorInternalServerException>
      | Declared<"apiIotdeviceadvisorResourceNotFoundException", ApiIotdeviceadvisorResourceNotFoundException>
      | Declared<"apiIotdeviceadvisorValidationException", ApiIotdeviceadvisorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopSuiteRunError> = [
      {
        on: 500,
        kind: "apiIotdeviceadvisorInternalServerException",
        decode: { kind: "json", schema: apiIotdeviceadvisorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotdeviceadvisorResourceNotFoundException",
        decode: { kind: "json", schema: apiIotdeviceadvisorResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotdeviceadvisorValidationException",
        decode: { kind: "json", schema: apiIotdeviceadvisorValidationExceptionSchema },
      },
    ];
  }

  export type TestWirelessDeviceRequest = {
    /** The ID of the wireless device to test. */
    id: string;
  };

  export class TestWirelessDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TestWirelessDeviceError> = [
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type UpdateEncryptionConfigurationRequest = {
    body?: EncryptionConfigurationRequest;
  };

  export class UpdateEncryptionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEncryptionConfigurationError> = [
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
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type UpdateEventConfigurationByResourceTypesRequest = {
    body?: GetEventConfigurationByResourceTypesResponse;
  };

  export class UpdateEventConfigurationByResourceTypesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEventConfigurationByResourceTypesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type UpdateMetricConfigurationRequest = {
    body?: GetMetricConfigurationResponse;
  };

  export class UpdateMetricConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMetricConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type UpdatePackageConfigurationRequest = {
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
    body?: GetPackageConfigurationResponse;
  };

  export class UpdatePackageConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePackageConfigurationError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdatePositionRequest = {
    /** Resource identifier of the resource for which position is updated. */
    resourceIdentifier: string;
    /** Resource type of the resource for which position is updated. */
    resourceType: ResourceTypeAwsIoTOperationsApi;
    body?: PositionsRequest;
  };

  export class UpdatePositionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePositionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type UpdateResourcePositionRequest = {
    /**
     * The identifier of the resource for which position information is updated. It can be the
     * wireless device ID or the wireless gateway ID, depending on the resource type.
     */
    resourceIdentifier: string;
    /**
     * The type of resource for which position information is updated, which can be a wireless
     * device or a wireless gateway.
     */
    resourceType: ResourceTypeAwsIoTOperationsApi;
    body?: string;
  };

  export class UpdateResourcePositionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateResourcePositionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }
}
