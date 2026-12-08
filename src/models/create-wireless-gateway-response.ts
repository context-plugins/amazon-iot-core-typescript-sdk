import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateWirelessGatewayResponse = {
  /** The Amazon Resource Name of the new resource. */
  arn?: string;
  /** The ID of the new wireless gateway. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWirelessGatewayResponseSchema: Schema<CreateWirelessGatewayResponse> =
  s.object<CreateWirelessGatewayResponse>(
    {
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
