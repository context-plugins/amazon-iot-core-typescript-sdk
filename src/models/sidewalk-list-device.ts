import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateListSchema, type CertificateList } from "./certificate-list.js";
import { sidewalkPositioningSchema, type SidewalkPositioning } from "./sidewalk-positioning.js";
import {
  statusSidewalkListDeviceSchema,
  type StatusSidewalkListDevice,
} from "./status-sidewalk-list-device.js";

export type SidewalkListDevice = {
  /** The Sidewalk Amazon ID. */
  amazonId?: string;
  /** The sidewalk device identification. */
  sidewalkId?: string;
  /** The Sidewalk manufacturing series number. */
  sidewalkManufacturingSn?: string;
  /** The sidewalk device certificates for Ed25519 and P256r1. */
  deviceCertificates?: CertificateList[];
  /** Sidewalk object used by list functions. */
  deviceProfileId?: string;
  /** The status of the Sidewalk devices, such as provisioned or registered. */
  status?: StatusSidewalkListDevice;
  positioning?: SidewalkPositioning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkListDeviceSchema: Schema<SidewalkListDevice> = s.object<SidewalkListDevice>(
  {
    amazonId: s.optional(s.string()),
    sidewalkId: s.optional(s.string()),
    sidewalkManufacturingSn: s.optional(s.string()),
    deviceCertificates: s.optional(s.array(s.lazy(() => certificateListSchema))),
    deviceProfileId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSidewalkListDeviceSchema)),
    positioning: s.optional(s.lazy(() => sidewalkPositioningSchema)),
    _keysMap: {
      amazonId: "AmazonId",
      sidewalkId: "SidewalkId",
      sidewalkManufacturingSn: "SidewalkManufacturingSn",
      deviceCertificates: "DeviceCertificates",
      deviceProfileId: "DeviceProfileId",
      status: "Status",
      positioning: "Positioning",
    },
  },
  { additionalProperties: s.json() },
);
