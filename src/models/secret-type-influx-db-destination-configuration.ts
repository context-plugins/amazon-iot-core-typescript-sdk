import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the secret that contains the InfluxDB API token. Valid values are SecretString and
 * SecretBinary. If omitted, IoT reads the secret as a string.
 */
export const SecretTypeInfluxDbDestinationConfiguration = {
  SecretString: "SecretString",
  SecretBinary: "SecretBinary",
} as const;
export type SecretTypeInfluxDbDestinationConfiguration =
  | (typeof SecretTypeInfluxDbDestinationConfiguration)[keyof typeof SecretTypeInfluxDbDestinationConfiguration]
  | (string & {});

export const secretTypeInfluxDbDestinationConfigurationSchema: EnumSchema<SecretTypeInfluxDbDestinationConfiguration> =
  s.enumOf<SecretTypeInfluxDbDestinationConfiguration>(SecretTypeInfluxDbDestinationConfiguration);
