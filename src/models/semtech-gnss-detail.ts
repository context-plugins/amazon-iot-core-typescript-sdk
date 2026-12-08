import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fecSchema, type Fec } from "./fec.js";
import { providerSchema, type Provider } from "./provider.js";
import {
  statusAwsIoTPositionConfigurationsApiSchema,
  type StatusAwsIoTPositionConfigurationsApi,
} from "./status-aws-io-tposition-configurations-api.js";
import {
  typeAwsIoTPositionConfigurationsApiSchema,
  type TypeAwsIoTPositionConfigurationsApi,
} from "./type-aws-io-tposition-configurations-api.js";

export type SemtechGnssDetail = {
  /** The vendor of the solver object. */
  provider?: Provider;
  /** The type of positioning solver used. */
  type?: TypeAwsIoTPositionConfigurationsApi;
  /** The status indicating whether the solver is enabled. */
  status?: StatusAwsIoTPositionConfigurationsApi;
  /** Whether forward error correction is enabled. */
  fec?: Fec;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const semtechGnssDetailSchema: Schema<SemtechGnssDetail> = s.object<SemtechGnssDetail>(
  {
    provider: s.optional(s.lazy(() => providerSchema)),
    type: s.optional(s.lazy(() => typeAwsIoTPositionConfigurationsApiSchema)),
    status: s.optional(s.lazy(() => statusAwsIoTPositionConfigurationsApiSchema)),
    fec: s.optional(s.lazy(() => fecSchema)),
    _keysMap: {
      provider: "Provider",
      type: "Type",
      status: "Status",
      fec: "Fec",
    },
  },
  { additionalProperties: s.json() },
);
