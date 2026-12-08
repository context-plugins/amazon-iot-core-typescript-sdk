import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SalesforceAction = {
  /**
   * The token used to authenticate access to the Salesforce IoT Cloud Input Stream. The token is
   * available from the Salesforce IoT Cloud platform after creation of the Input Stream.
   */
  token: string;
  /**
   * The URL exposed by the Salesforce IoT Cloud Input Stream. The URL is available from the
   * Salesforce IoT Cloud platform after creation of the Input Stream.
   */
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceActionSchema: Schema<SalesforceAction> = s.object<SalesforceAction>(
  {
    token: s.string(),
    url: s.string(),
  },
  { additionalProperties: s.json() },
);
