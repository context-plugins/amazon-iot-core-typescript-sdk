import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationProtocolSchema, type ApplicationProtocol } from "./application-protocol.js";
import { authenticationTypeSchema, type AuthenticationType } from "./authentication-type.js";
import { authorizerConfigSchema, type AuthorizerConfig } from "./authorizer-config.js";
import { clientCertificateConfigSchema, type ClientCertificateConfig } from "./client-certificate-config.js";
import { serverCertificateConfigSchema, type ServerCertificateConfig } from "./server-certificate-config.js";
import {
  serviceTypeDomainConfigurationsRequestSchema,
  type ServiceTypeDomainConfigurationsRequest,
} from "./service-type-domain-configurations-request.js";
import { tagSchema, type Tag } from "./tag.js";
import { tlsConfigSchema, type TlsConfig } from "./tls-config.js";

export type DomainConfigurationsRequest = {
  /** The name of the domain. */
  domainName?: string;
  /**
   * The ARNs of the certificates that IoT passes to the device during the TLS handshake. Currently
   * you can specify only one certificate ARN. This value is not required for Amazon Web
   * Services-managed domains.
   */
  serverCertificateArns?: string[];
  /**
   * The certificate used to validate the server certificate and prove domain name ownership. This
   * certificate must be signed by a public certificate authority. This value is not required for
   * Amazon Web Services-managed domains.
   */
  validationCertificateArn?: string;
  authorizerConfig?: AuthorizerConfig;
  /**
   * The type of service delivered by the endpoint. Amazon Web Services IoT Core currently supports
   * only the DATA service type.
   */
  serviceType?: ServiceTypeDomainConfigurationsRequest;
  /**
   * Metadata which can be used to manage the domain configuration. For URI Request parameters use
   * format: ...key1=value1&key2=value2... For the CLI command-line parameter use format: &&tags
   * "key1=value1&key2=value2..." For the cli-input-json file use format: "tags":
   * "key1=value1&key2=value2..."
   */
  tags?: Tag[];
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

export const domainConfigurationsRequestSchema: Schema<DomainConfigurationsRequest> =
  s.object<DomainConfigurationsRequest>(
    {
      domainName: s.optional(s.string()),
      serverCertificateArns: s.optional(s.array(s.string())),
      validationCertificateArn: s.optional(s.string()),
      authorizerConfig: s.optional(s.lazy(() => authorizerConfigSchema)),
      serviceType: s.optional(s.lazy(() => serviceTypeDomainConfigurationsRequestSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      tlsConfig: s.optional(s.lazy(() => tlsConfigSchema)),
      serverCertificateConfig: s.optional(s.lazy(() => serverCertificateConfigSchema)),
      authenticationType: s.optional(s.lazy(() => authenticationTypeSchema)),
      applicationProtocol: s.optional(s.lazy(() => applicationProtocolSchema)),
      clientCertificateConfig: s.optional(s.lazy(() => clientCertificateConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
