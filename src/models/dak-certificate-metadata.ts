import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DakCertificateMetadata = {
  /** The certificate ID for the DAK. */
  certificateId: string;
  /**
   * The maximum number of signatures that the DAK can sign. A value of -1 indicates that there's no
   * device limit.
   */
  maxAllowedSignature?: number;
  /** Whether factory support has been enabled. */
  factorySupport?: boolean;
  /**
   * The advertised product ID (APID) that's used for pre-production and production applications.
   */
  apId?: string;
  /** The device type ID that's used for prototyping applications. */
  deviceTypeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dakCertificateMetadataSchema: Schema<DakCertificateMetadata> = s.object<DakCertificateMetadata>(
  {
    certificateId: s.string(),
    maxAllowedSignature: s.optional(s.int()),
    factorySupport: s.optional(s.boolean()),
    apId: s.optional(s.string()),
    deviceTypeId: s.optional(s.string()),
    _keysMap: {
      certificateId: "CertificateId",
      maxAllowedSignature: "MaxAllowedSignature",
      factorySupport: "FactorySupport",
      apId: "ApId",
      deviceTypeId: "DeviceTypeId",
    },
  },
  { additionalProperties: s.json() },
);
