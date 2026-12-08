import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MessageType = {
  CustomCommandIdNotify: "CUSTOM_COMMAND_ID_NOTIFY",
  CustomCommandIdGet: "CUSTOM_COMMAND_ID_GET",
  CustomCommandIdSet: "CUSTOM_COMMAND_ID_SET",
  CustomCommandIdResp: "CUSTOM_COMMAND_ID_RESP",
} as const;
export type MessageType = (typeof MessageType)[keyof typeof MessageType] | (string & {});

export const messageTypeSchema: EnumSchema<MessageType> = s.enumOf<MessageType>(MessageType);
