import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiIotwirelessTagSchema, type ApiIotwirelessTag } from "./api-iotwireless-tag.js";
import {
  updateWirelessGatewayTaskCreateSchema,
  type UpdateWirelessGatewayTaskCreate,
} from "./update-wireless-gateway-task-create.js";

export type WirelessGatewayTaskDefinitionsRequest = {
  /**
   * Whether to automatically create tasks using this task definition for all gateways with the
   * specified current version. If false, the task must me created by calling
   * CreateWirelessGatewayTask.
   */
  autoCreateTasks: boolean;
  /** The name of the new resource. */
  name?: string;
  update?: UpdateWirelessGatewayTaskCreate;
  /**
   * Each resource must have a unique client request token. The client token is used to implement
   * idempotency. It ensures that the request completes no more than one time. If you retry a
   * request with the same token and the same parameters, the request will complete successfully.
   * However, if you try to create a new resource using the same token but different parameters, an
   * HTTP 409 conflict occurs. If you omit this value, AWS SDKs will automatically generate a unique
   * client request. For more information about idempotency, see Ensuring idempotency in Amazon EC2
   * API requests.
   */
  clientRequestToken?: string;
  /**
   * The tags to attach to the specified resource. Tags are metadata that you can use to manage a
   * resource.
   */
  tags?: ApiIotwirelessTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessGatewayTaskDefinitionsRequestSchema: Schema<WirelessGatewayTaskDefinitionsRequest> =
  s.object<WirelessGatewayTaskDefinitionsRequest>(
    {
      autoCreateTasks: s.boolean(),
      name: s.optional(s.string()),
      update: s.optional(s.lazy(() => updateWirelessGatewayTaskCreateSchema)),
      clientRequestToken: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => apiIotwirelessTagSchema))),
      _keysMap: {
        autoCreateTasks: "AutoCreateTasks",
        name: "Name",
        update: "Update",
        clientRequestToken: "ClientRequestToken",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
