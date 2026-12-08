import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  certificateModeCacertificateRequestSchema,
  type CertificateModeCacertificateRequest,
} from "./certificate-mode-cacertificate-request.js";
import { registrationConfigSchema, type RegistrationConfig } from "./registration-config.js";
import { tagSchema, type Tag } from "./tag.js";

export type CacertificateRequestRegisterCaCertificate = {
  /** The CA certificate. */
  caCertificate: string;
  /**
   * The private key verification certificate. If certificateMode is SNI_ONLY, the
   * verificationCertificate field must be empty. If certificateMode is DEFAULT or not provided, the
   * verificationCertificate field must not be empty.
   */
  verificationCertificate?: string;
  registrationConfig?: RegistrationConfig;
  /**
   * Metadata which can be used to manage the CA certificate. For URI Request parameters use format:
   * ...key1=value1&key2=value2... For the CLI command-line parameter use format: &&tags
   * "key1=value1&key2=value2..." For the cli-input-json file use format: "tags":
   * "key1=value1&key2=value2..."
   */
  tags?: Tag[];
  /**
   * Describes the certificate mode in which the Certificate Authority (CA) will be registered. If
   * the verificationCertificate field is not provided, set certificateMode to be SNI_ONLY. If the
   * verificationCertificate field is provided, set certificateMode to be DEFAULT. When
   * certificateMode is not provided, it defaults to DEFAULT. All the device certificates that are
   * registered using this CA will be registered in the same certificate mode as the CA. For more
   * information about certificate mode for device certificates, see certificate mode.
   */
  certificateMode?: CertificateModeCacertificateRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cacertificateRequestRegisterCaCertificateSchema: Schema<CacertificateRequestRegisterCaCertificate> =
  s.object<CacertificateRequestRegisterCaCertificate>(
    {
      caCertificate: s.string(),
      verificationCertificate: s.optional(s.string()),
      registrationConfig: s.optional(s.lazy(() => registrationConfigSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      certificateMode: s.optional(s.lazy(() => certificateModeCacertificateRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
