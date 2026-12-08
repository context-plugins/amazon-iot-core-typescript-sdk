import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fecSchema, type Fec } from "./fec.js";
import {
  statusAwsIoTPositionConfigurationsApiSchema,
  type StatusAwsIoTPositionConfigurationsApi,
} from "./status-aws-io-tposition-configurations-api.js";

export type SemtechGnssConfiguration = {
  /** The status indicating whether the solver is enabled. */
  status: StatusAwsIoTPositionConfigurationsApi;
  /** Whether forward error correction is enabled. */
  fec: Fec;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const semtechGnssConfigurationSchema: Schema<SemtechGnssConfiguration> =
  s.object<SemtechGnssConfiguration>(
    {
      status: statusAwsIoTPositionConfigurationsApiSchema,
      fec: fecSchema,
      _keysMap: {
        status: "Status",
        fec: "Fec",
      },
    },
    { additionalProperties: s.json() },
  );
