import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateWirelessGatewayTaskDefinitionResponse = {
  /** The ID of the new wireless gateway task definition. */
  id?: string;
  /** The Amazon Resource Name of the resource. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWirelessGatewayTaskDefinitionResponseSchema: Schema<CreateWirelessGatewayTaskDefinitionResponse> =
  s.object<CreateWirelessGatewayTaskDefinitionResponse>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
