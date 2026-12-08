import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzMqtt5PayloadFormatIndicator = {
  UnspecifiedBytes: "UNSPECIFIED_BYTES",
  Utf8Data: "UTF8_DATA",
} as const;
export type XAmzMqtt5PayloadFormatIndicator =
  | (typeof XAmzMqtt5PayloadFormatIndicator)[keyof typeof XAmzMqtt5PayloadFormatIndicator]
  | (string & {});

export const xAmzMqtt5PayloadFormatIndicatorSchema: EnumSchema<XAmzMqtt5PayloadFormatIndicator> =
  s.enumOf<XAmzMqtt5PayloadFormatIndicator>(XAmzMqtt5PayloadFormatIndicator);
