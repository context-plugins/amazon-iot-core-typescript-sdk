import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mitigationActionIdentifierSchema,
  type MitigationActionIdentifier,
} from "./mitigation-action-identifier.js";

export type ListMitigationActionsResponse = {
  /** A set of actions that matched the specified filter criteria. */
  actionIdentifiers?: MitigationActionIdentifier[];
  /** The token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMitigationActionsResponseSchema: Schema<ListMitigationActionsResponse> =
  s.object<ListMitigationActionsResponse>(
    {
      actionIdentifiers: s.optional(s.array(s.lazy(() => mitigationActionIdentifierSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
