import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  defaultSessionParametersMulticastSchema,
  type DefaultSessionParametersMulticast,
} from "./default-session-parameters-multicast.js";
import { dlClassSchema, type DlClass } from "./dl-class.js";
import {
  participatingGatewaysMulticastSchema,
  type ParticipatingGatewaysMulticast,
} from "./participating-gateways-multicast.js";
import { rfRegionSchema, type RfRegion } from "./rf-region.js";

export type LoRaWanMulticastGet = {
  rfRegion?: RfRegion;
  dlClass?: DlClass;
  numberOfDevicesRequested?: number;
  numberOfDevicesInGroup?: number;
  participatingGateways?: ParticipatingGatewaysMulticast;
  defaultSessionParameters?: DefaultSessionParametersMulticast;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanMulticastGetSchema: Schema<LoRaWanMulticastGet> = s.object<LoRaWanMulticastGet>(
  {
    rfRegion: s.optional(s.lazy(() => rfRegionSchema)),
    dlClass: s.optional(s.lazy(() => dlClassSchema)),
    numberOfDevicesRequested: s.optional(s.int()),
    numberOfDevicesInGroup: s.optional(s.int()),
    participatingGateways: s.optional(s.lazy(() => participatingGatewaysMulticastSchema)),
    defaultSessionParameters: s.optional(s.lazy(() => defaultSessionParametersMulticastSchema)),
    _keysMap: {
      rfRegion: "RfRegion",
      dlClass: "DlClass",
      numberOfDevicesRequested: "NumberOfDevicesRequested",
      numberOfDevicesInGroup: "NumberOfDevicesInGroup",
      participatingGateways: "ParticipatingGateways",
      defaultSessionParameters: "DefaultSessionParameters",
    },
  },
  { additionalProperties: s.json() },
);
