import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateNetworkAnalyzerConfigurationResponse = {
  /** The Amazon Resource Name of the new resource. */
  arn?: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNetworkAnalyzerConfigurationResponseSchema: Schema<CreateNetworkAnalyzerConfigurationResponse> =
  s.object<CreateNetworkAnalyzerConfigurationResponse>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
