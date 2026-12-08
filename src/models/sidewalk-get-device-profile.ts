import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dakCertificateMetadataSchema, type DakCertificateMetadata } from "./dak-certificate-metadata.js";

export type SidewalkGetDeviceProfile = {
  /** The Sidewalk application server public key. */
  applicationServerPublicKey?: string;
  /** Gets information about the certification status of a Sidewalk device profile. */
  qualificationStatus?: boolean;
  /** The DAK certificate information of the Sidewalk device profile. */
  dakCertificateMetadata?: DakCertificateMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkGetDeviceProfileSchema: Schema<SidewalkGetDeviceProfile> =
  s.object<SidewalkGetDeviceProfile>(
    {
      applicationServerPublicKey: s.optional(s.string()),
      qualificationStatus: s.optional(s.boolean()),
      dakCertificateMetadata: s.optional(s.array(s.lazy(() => dakCertificateMetadataSchema))),
      _keysMap: {
        applicationServerPublicKey: "ApplicationServerPublicKey",
        qualificationStatus: "QualificationStatus",
        dakCertificateMetadata: "DakCertificateMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
