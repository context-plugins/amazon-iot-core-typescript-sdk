import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sbomSchema, type Sbom } from "./sbom.js";

export type PackagesVersionsSbomRequest = {
  sbom: Sbom;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packagesVersionsSbomRequestSchema: Schema<PackagesVersionsSbomRequest> =
  s.object<PackagesVersionsSbomRequest>(
    {
      sbom: sbomSchema,
    },
    { additionalProperties: s.json() },
  );
