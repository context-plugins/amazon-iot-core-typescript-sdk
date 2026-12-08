import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateWirelessGatewayTaskCreateSchema,
  type UpdateWirelessGatewayTaskCreate,
} from "./update-wireless-gateway-task-create.js";

export type GetWirelessGatewayTaskDefinitionResponse = {
  /**
   * Whether to automatically create tasks using this task definition for all gateways with the
   * specified current version. If false, the task must me created by calling
   * CreateWirelessGatewayTask.
   */
  autoCreateTasks?: boolean;
  /** The name of the resource. */
  name?: string;
  update?: UpdateWirelessGatewayTaskCreate;
  /** The Amazon Resource Name of the resource. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWirelessGatewayTaskDefinitionResponseSchema: Schema<GetWirelessGatewayTaskDefinitionResponse> =
  s.object<GetWirelessGatewayTaskDefinitionResponse>(
    {
      autoCreateTasks: s.optional(s.boolean()),
      name: s.optional(s.string()),
      update: s.optional(s.lazy(() => updateWirelessGatewayTaskCreateSchema)),
      arn: s.optional(s.string()),
      _keysMap: {
        autoCreateTasks: "AutoCreateTasks",
        name: "Name",
        update: "Update",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
