import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { influxDbVersionSchema, type InfluxDbVersion } from "./influx-db-version.js";
import {
  secretTypeInfluxDbDestinationConfigurationSchema,
  type SecretTypeInfluxDbDestinationConfiguration,
} from "./secret-type-influx-db-destination-configuration.js";

export type InfluxDbDestinationConfiguration = {
  /** The URL of the InfluxDB instance to write to. */
  endpoint: string;
  /** The major version of the InfluxDB instance. Valid values are V2 and V3. */
  influxDbVersion: InfluxDbVersion;
  /**
   * The ARN or name of the Amazon Web Services Secrets Manager secret that contains the InfluxDB
   * API token.
   */
  secretId: string;
  /**
   * The type of the secret that contains the InfluxDB API token. Valid values are SecretString and
   * SecretBinary. If omitted, IoT reads the secret as a string.
   */
  secretType?: SecretTypeInfluxDbDestinationConfiguration;
  /**
   * The key to read from the secret value when the secret contains a JSON object. If omitted, IoT
   * uses the entire secret value as the InfluxDB API token.
   */
  secretKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const influxDbDestinationConfigurationSchema: Schema<InfluxDbDestinationConfiguration> =
  s.object<InfluxDbDestinationConfiguration>(
    {
      endpoint: s.string(),
      influxDbVersion: influxDbVersionSchema,
      secretId: s.string(),
      secretType: s.optional(s.lazy(() => secretTypeInfluxDbDestinationConfigurationSchema)),
      secretKey: s.optional(s.string()),
      _keysMap: {
        influxDbVersion: "influxDBVersion",
      },
    },
    { additionalProperties: s.json() },
  );
