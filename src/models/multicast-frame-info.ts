import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MulticastFrameInfo = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type MulticastFrameInfo = (typeof MulticastFrameInfo)[keyof typeof MulticastFrameInfo] | (string & {});

export const multicastFrameInfoSchema: EnumSchema<MulticastFrameInfo> =
  s.enumOf<MulticastFrameInfo>(MulticastFrameInfo);
