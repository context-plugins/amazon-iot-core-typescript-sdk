import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateListSchema, type CertificateList } from "./certificate-list.js";
import { sidewalkPositioningSchema, type SidewalkPositioning } from "./sidewalk-positioning.js";
import {
  statusAwsIoTWirelessDevicesApiSchema,
  type StatusAwsIoTWirelessDevicesApi,
} from "./status-aws-io-twireless-devices-api.js";

export type SidewalkDevice = {
  amazonId?: string;
  /** The sidewalk device identification. */
  sidewalkId?: string;
  /** The Sidewalk manufacturing series number. */
  sidewalkManufacturingSn?: string;
  /** The sidewalk device certificates for Ed25519 and P256r1. */
  deviceCertificates?: CertificateList[];
  /** The Sidewalk device private keys that will be used for onboarding the device. */
  privateKeys?: CertificateList[];
  /** The ID of the Sidewalk device profile. */
  deviceProfileId?: string;
  /** The ID of the Sidewalk device profile. */
  certificateId?: string;
  /** The Sidewalk device status, such as provisioned or registered. */
  status?: StatusAwsIoTWirelessDevicesApi;
  positioning?: SidewalkPositioning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkDeviceSchema: Schema<SidewalkDevice> = s.object<SidewalkDevice>(
  {
    amazonId: s.optional(s.string()),
    sidewalkId: s.optional(s.string()),
    sidewalkManufacturingSn: s.optional(s.string()),
    deviceCertificates: s.optional(s.array(s.lazy(() => certificateListSchema))),
    privateKeys: s.optional(s.array(s.lazy(() => certificateListSchema))),
    deviceProfileId: s.optional(s.string()),
    certificateId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsIoTWirelessDevicesApiSchema)),
    positioning: s.optional(s.lazy(() => sidewalkPositioningSchema)),
    _keysMap: {
      amazonId: "AmazonId",
      sidewalkId: "SidewalkId",
      sidewalkManufacturingSn: "SidewalkManufacturingSn",
      deviceCertificates: "DeviceCertificates",
      privateKeys: "PrivateKeys",
      deviceProfileId: "DeviceProfileId",
      certificateId: "CertificateId",
      status: "Status",
      positioning: "Positioning",
    },
  },
  { additionalProperties: s.json() },
);
