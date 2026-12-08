import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PublishFindingToSnsParams = {
  /** The ARN of the topic to which you want to publish the findings. */
  topicArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publishFindingToSnsParamsSchema: Schema<PublishFindingToSnsParams> =
  s.object<PublishFindingToSnsParams>(
    {
      topicArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
