import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoRegistrationStatusSchema, type AutoRegistrationStatus } from "./auto-registration-status.js";
import { certificateModeSchema, type CertificateMode } from "./certificate-mode.js";
import { certificateValiditySchema, type CertificateValidity } from "./certificate-validity.js";
import {
  statusCaCertificateDescriptionSchema,
  type StatusCaCertificateDescription,
} from "./status-ca-certificate-description.js";

export type CaCertificateDescriptionAwsIoTCacertificatesApi = {
  /** The CA certificate ARN. */
  certificateArn?: string;
  /** The CA certificate ID. */
  certificateId?: string;
  /** The status of a CA certificate. */
  status?: StatusCaCertificateDescription;
  /** The CA certificate data, in PEM format. */
  certificatePem?: string;
  /** The owner of the CA certificate. */
  ownedBy?: string;
  /** The date the CA certificate was created. */
  creationDate?: Date;
  /**
   * Whether the CA certificate configured for auto registration of device certificates. Valid
   * values are "ENABLE" and "DISABLE"
   */
  autoRegistrationStatus?: AutoRegistrationStatus;
  /** The date the CA certificate was last modified. */
  lastModifiedDate?: Date;
  /** The customer version of the CA certificate. */
  customerVersion?: number;
  /** The generation ID of the CA certificate. */
  generationId?: string;
  validity?: CertificateValidity;
  /**
   * The mode of the CA. All the device certificates that are registered using this CA will be
   * registered in the same mode as the CA. For more information about certificate mode for device
   * certificates, see certificate mode.
   */
  certificateMode?: CertificateMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const caCertificateDescriptionAwsIoTCacertificatesApiSchema: Schema<CaCertificateDescriptionAwsIoTCacertificatesApi> =
  s.object<CaCertificateDescriptionAwsIoTCacertificatesApi>(
    {
      certificateArn: s.optional(s.string()),
      certificateId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusCaCertificateDescriptionSchema)),
      certificatePem: s.optional(s.string()),
      ownedBy: s.optional(s.string()),
      creationDate: s.optional(s.dateTime()),
      autoRegistrationStatus: s.optional(s.lazy(() => autoRegistrationStatusSchema)),
      lastModifiedDate: s.optional(s.dateTime()),
      customerVersion: s.optional(s.int()),
      generationId: s.optional(s.string()),
      validity: s.optional(s.lazy(() => certificateValiditySchema)),
      certificateMode: s.optional(s.lazy(() => certificateModeSchema)),
    },
    { additionalProperties: s.json() },
  );
