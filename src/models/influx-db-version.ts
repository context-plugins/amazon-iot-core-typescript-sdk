import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The major version of the InfluxDB instance. Valid values are V2 and V3. */
export const InfluxDbVersion = {
  V2: "V2",
  V3: "V3",
} as const;
export type InfluxDbVersion = (typeof InfluxDbVersion)[keyof typeof InfluxDbVersion] | (string & {});

export const influxDbVersionSchema: EnumSchema<InfluxDbVersion> = s.enumOf<InfluxDbVersion>(InfluxDbVersion);
