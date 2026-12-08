import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the secret that contains the InfluxDB API token. Valid values are SecretString and
 * SecretBinary.
 */
export const SecretType = {
  SecretString: "SecretString",
  SecretBinary: "SecretBinary",
} as const;
export type SecretType = (typeof SecretType)[keyof typeof SecretType] | (string & {});

export const secretTypeSchema: EnumSchema<SecretType> = s.enumOf<SecretType>(SecretType);
