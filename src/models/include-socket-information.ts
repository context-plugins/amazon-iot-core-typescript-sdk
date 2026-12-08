import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IncludeSocketInformation = {
  GetThingConnectivityData: "GET_THING_CONNECTIVITY_DATA",
} as const;
export type IncludeSocketInformation =
  | (typeof IncludeSocketInformation)[keyof typeof IncludeSocketInformation]
  | (string & {});

export const includeSocketInformationSchema: EnumSchema<IncludeSocketInformation> =
  s.enumOf<IncludeSocketInformation>(IncludeSocketInformation);
