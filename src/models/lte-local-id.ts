import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LteLocalId = {
  /** Physical cell ID. */
  pci: number;
  /**
   * Evolved universal terrestrial radio access (E-UTRA) absolute radio frequency channel number
   * (FCN).
   */
  earfcn: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lteLocalIdSchema: Schema<LteLocalId> = s.object<LteLocalId>(
  {
    pci: s.int(),
    earfcn: s.int(),
    _keysMap: {
      pci: "Pci",
      earfcn: "Earfcn",
    },
  },
  { additionalProperties: s.json() },
);
