import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationProtocolSchema, type ApplicationProtocol } from "./application-protocol.js";
import { authenticationTypeSchema, type AuthenticationType } from "./authentication-type.js";
import { authorizerConfigSchema, type AuthorizerConfig } from "./authorizer-config.js";
import { clientCertificateConfigSchema, type ClientCertificateConfig } from "./client-certificate-config.js";
import {
  domainConfigurationStatusDomainConfigurationsRequestSchema,
  type DomainConfigurationStatusDomainConfigurationsRequest,
} from "./domain-configuration-status-domain-configurations-request.js";
import { serverCertificateConfigSchema, type ServerCertificateConfig } from "./server-certificate-config.js";
import { tlsConfigSchema, type TlsConfig } from "./tls-config.js";

export type DomainConfigurationsRequestUpdateDomainConfiguration = {
  authorizerConfig?: AuthorizerConfig;
  /** The status to which the domain configuration should be updated. */
  domainConfigurationStatus?: DomainConfigurationStatusDomainConfigurationsRequest;
  /** Removes the authorization configuration from a domain. */
  removeAuthorizerConfig?: boolean;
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

export const domainConfigurationsRequestUpdateDomainConfigurationSchema: Schema<DomainConfigurationsRequestUpdateDomainConfiguration> =
  s.object<DomainConfigurationsRequestUpdateDomainConfiguration>(
    {
      authorizerConfig: s.optional(s.lazy(() => authorizerConfigSchema)),
      domainConfigurationStatus: s.optional(
        s.lazy(() => domainConfigurationStatusDomainConfigurationsRequestSchema),
      ),
      removeAuthorizerConfig: s.optional(s.boolean()),
      tlsConfig: s.optional(s.lazy(() => tlsConfigSchema)),
      serverCertificateConfig: s.optional(s.lazy(() => serverCertificateConfigSchema)),
      authenticationType: s.optional(s.lazy(() => authenticationTypeSchema)),
      applicationProtocol: s.optional(s.lazy(() => applicationProtocolSchema)),
      clientCertificateConfig: s.optional(s.lazy(() => clientCertificateConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
