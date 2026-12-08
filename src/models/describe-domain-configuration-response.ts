import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationProtocolSchema, type ApplicationProtocol } from "./application-protocol.js";
import { authenticationTypeSchema, type AuthenticationType } from "./authentication-type.js";
import { authorizerConfigSchema, type AuthorizerConfig } from "./authorizer-config.js";
import { clientCertificateConfigSchema, type ClientCertificateConfig } from "./client-certificate-config.js";
import {
  domainConfigurationStatusSchema,
  type DomainConfigurationStatus,
} from "./domain-configuration-status.js";
import { domainTypeSchema, type DomainType } from "./domain-type.js";
import { serverCertificateConfigSchema, type ServerCertificateConfig } from "./server-certificate-config.js";
import {
  serverCertificateSummarySchema,
  type ServerCertificateSummary,
} from "./server-certificate-summary.js";
import { serviceTypeSchema, type ServiceType } from "./service-type.js";
import { tlsConfigSchema, type TlsConfig } from "./tls-config.js";

export type DescribeDomainConfigurationResponse = {
  /** The name of the domain configuration. */
  domainConfigurationName?: string;
  /** The ARN of the domain configuration. */
  domainConfigurationArn?: string;
  /** The name of the domain. */
  domainName?: string;
  /**
   * A list containing summary information about the server certificate included in the domain
   * configuration.
   */
  serverCertificates?: ServerCertificateSummary[];
  authorizerConfig?: AuthorizerConfig;
  /** A Boolean value that specifies the current state of the domain configuration. */
  domainConfigurationStatus?: DomainConfigurationStatus;
  /** The type of service delivered by the endpoint. */
  serviceType?: ServiceType;
  /** The type of the domain. */
  domainType?: DomainType;
  /** The date and time the domain configuration's status was last changed. */
  lastStatusChangeDate?: Date;
  tlsConfig?: TlsConfig;
  serverCertificateConfig?: ServerCertificateConfig;
  /**
   * An enumerated string that speciﬁes the authentication type. CUSTOM_AUTH_X509 - Use custom
   * authentication and authorization with additional details from the X.509 client certificate.
   * CUSTOM_AUTH - Use custom authentication and authorization. For more information, see Custom
   * authentication and authorization. AWS_X509 - Use X.509 client certificates without custom
   * authentication and authorization. For more information, see X.509 client certificates.
   * AWS_SIGV4 - Use Amazon Web Services Signature Version 4. For more information, see IAM users,
   * groups, and roles. DEFAULT - Use a combination of port
   */
  authenticationType?: AuthenticationType;
  /**
   * An enumerated string that speciﬁes the application-layer protocol. SECURE_MQTT - MQTT over TLS.
   * MQTT_WSS - MQTT over WebSocket. HTTPS - HTTP over TLS. DEFAULT - Use a combination of port and
   * Application Layer Protocol Negotiation (ALPN) to specify application_layer protocol. For more
   * information, see Device communication protocols.
   */
  applicationProtocol?: ApplicationProtocol;
  clientCertificateConfig?: ClientCertificateConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDomainConfigurationResponseSchema: Schema<DescribeDomainConfigurationResponse> =
  s.object<DescribeDomainConfigurationResponse>(
    {
      domainConfigurationName: s.optional(s.string()),
      domainConfigurationArn: s.optional(s.string()),
      domainName: s.optional(s.string()),
      serverCertificates: s.optional(s.array(s.lazy(() => serverCertificateSummarySchema))),
      authorizerConfig: s.optional(s.lazy(() => authorizerConfigSchema)),
      domainConfigurationStatus: s.optional(s.lazy(() => domainConfigurationStatusSchema)),
      serviceType: s.optional(s.lazy(() => serviceTypeSchema)),
      domainType: s.optional(s.lazy(() => domainTypeSchema)),
      lastStatusChangeDate: s.optional(s.dateTime()),
      tlsConfig: s.optional(s.lazy(() => tlsConfigSchema)),
      serverCertificateConfig: s.optional(s.lazy(() => serverCertificateConfigSchema)),
      authenticationType: s.optional(s.lazy(() => authenticationTypeSchema)),
      applicationProtocol: s.optional(s.lazy(() => applicationProtocolSchema)),
      clientCertificateConfig: s.optional(s.lazy(() => clientCertificateConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
