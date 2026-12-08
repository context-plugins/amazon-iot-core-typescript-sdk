import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { influxDbVersionSchema, type InfluxDbVersion } from "./influx-db-version.js";
import { secretTypeSchema, type SecretType } from "./secret-type.js";

export type InfluxDbDestinationProperties = {
  /** The URL of the InfluxDB instance that the destination writes to. */
  endpoint?: string;
  /** The major version of the InfluxDB instance. Valid values are V2 and V3. */
  influxDbVersion?: InfluxDbVersion;
  /**
   * The ARN or name of the Amazon Web Services Secrets Manager secret that contains the InfluxDB
   * API token.
   */
  secretId?: string;
  /**
   * The type of the secret that contains the InfluxDB API token. Valid values are SecretString and
   * SecretBinary.
   */
  secretType?: SecretType;
  /** The key that is read from the secret value when the secret contains a JSON object. */
  secretKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const influxDbDestinationPropertiesSchema: Schema<InfluxDbDestinationProperties> =
  s.object<InfluxDbDestinationProperties>(
    {
      endpoint: s.optional(s.string()),
      influxDbVersion: s.optional(s.lazy(() => influxDbVersionSchema)),
      secretId: s.optional(s.string()),
      secretType: s.optional(s.lazy(() => secretTypeSchema)),
      secretKey: s.optional(s.string()),
      _keysMap: {
        influxDbVersion: "influxDBVersion",
      },
    },
    { additionalProperties: s.json() },
  );
