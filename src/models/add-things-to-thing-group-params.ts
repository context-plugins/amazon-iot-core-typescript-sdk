import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddThingsToThingGroupParams = {
  /**
   * The list of groups to which you want to add the things that triggered the mitigation action.
   * You can add a thing to a maximum of 10 groups, but you can't add a thing to more than one group
   * in the same hierarchy.
   */
  thingGroupNames: string[];
  /**
   * Specifies if this mitigation action can move the things that triggered the mitigation action
   * even if they are part of one or more dynamic thing groups.
   */
  overrideDynamicGroups?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addThingsToThingGroupParamsSchema: Schema<AddThingsToThingGroupParams> =
  s.object<AddThingsToThingGroupParams>(
    {
      thingGroupNames: s.array(s.string()),
      overrideDynamicGroups: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
