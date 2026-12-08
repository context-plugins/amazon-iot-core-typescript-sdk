import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsIoTWirelessDevicesApiSchema,
  type TypeAwsIoTWirelessDevicesApi,
} from "./type-aws-io-twireless-devices-api.js";

export type ApplicationConfig = {
  fPort?: number;
  /**
   * Application type, which can be specified to obtain real-time position information of your
   * LoRaWAN device.
   */
  type?: TypeAwsIoTWirelessDevicesApi;
  /**
   * The name of the position data destination that describes the AWS IoT rule that processes the
   * device's position data for use by AWS IoT Core for LoRaWAN.
   */
  destinationName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationConfigSchema: Schema<ApplicationConfig> = s.object<ApplicationConfig>(
  {
    fPort: s.optional(s.int()),
    type: s.optional(s.lazy(() => typeAwsIoTWirelessDevicesApiSchema)),
    destinationName: s.optional(s.string()),
    _keysMap: {
      fPort: "FPort",
      type: "Type",
      destinationName: "DestinationName",
    },
  },
  { additionalProperties: s.json() },
);
