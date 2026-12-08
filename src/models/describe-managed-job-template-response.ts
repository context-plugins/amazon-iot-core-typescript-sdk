import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentParameterSchema, type DocumentParameter } from "./document-parameter.js";

export type DescribeManagedJobTemplateResponse = {
  /** The unique name of a managed template, such as AWS-Reboot. */
  templateName?: string;
  /** The unique Amazon Resource Name (ARN) of the managed template. */
  templateArn?: string;
  /** The unique description of a managed template. */
  description?: string;
  /** The version for a managed template. */
  templateVersion?: string;
  /** A list of environments that are supported with the managed job template. */
  environments?: string[];
  /**
   * A map of key-value pairs that you can use as guidance to specify the inputs for creating a job
   * from a managed template. documentParameters can only be used when creating jobs from Amazon Web
   * Services managed templates. This parameter can't be used with custom job templates or to create
   * jobs from them.
   */
  documentParameters?: DocumentParameter[];
  /** The document schema for a managed job template. */
  document?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeManagedJobTemplateResponseSchema: Schema<DescribeManagedJobTemplateResponse> =
  s.object<DescribeManagedJobTemplateResponse>(
    {
      templateName: s.optional(s.string()),
      templateArn: s.optional(s.string()),
      description: s.optional(s.string()),
      templateVersion: s.optional(s.string()),
      environments: s.optional(s.array(s.string())),
      documentParameters: s.optional(s.array(s.lazy(() => documentParameterSchema))),
      document: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
