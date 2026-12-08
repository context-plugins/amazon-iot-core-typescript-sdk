import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  secondary: (subPath: string) => UrlTemplate;
  secondaryAwsIoTJobsApi: (subPath: string) => UrlTemplate;
  tertiary: (subPath: string) => UrlTemplate;
  quaternary: (subPath: string) => UrlTemplate;
  quinary: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://iot.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  secondary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://api.iotwireless.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  secondaryAwsIoTJobsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://data.jobs.iot.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  tertiary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://api.tunneling.iot.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  quaternary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://data-ats.iot.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  quinary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://api.iotdeviceadvisor.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    secondary: resolveBaseUrl(secondaryServer(options)),
    secondaryAwsIoTJobsApi: resolveBaseUrl(secondaryAwsIoTJobsApiServer(options)),
    tertiary: resolveBaseUrl(tertiaryServer(options)),
    quaternary: resolveBaseUrl(quaternaryServer(options)),
    quinary: resolveBaseUrl(quinaryServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    secondary: (subPath) => ({ baseUrl: base.secondary, subPath }),
    secondaryAwsIoTJobsApi: (subPath) => ({ baseUrl: base.secondaryAwsIoTJobsApi, subPath }),
    tertiary: (subPath) => ({ baseUrl: base.tertiary, subPath }),
    quaternary: (subPath) => ({ baseUrl: base.quaternary, subPath }),
    quinary: (subPath) => ({ baseUrl: base.quinary, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function secondaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.secondary.baseUrl.decode(options.serverOptions?.secondary?.baseUrl),
    variables: { region: serverSchemas.secondary.region.decode(options.serverOptions?.secondary?.region) },
  };
}

function secondaryAwsIoTJobsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.secondaryAwsIoTJobsApi.baseUrl.decode(
      options.serverOptions?.secondaryAwsIoTJobsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.secondaryAwsIoTJobsApi.region.decode(
        options.serverOptions?.secondaryAwsIoTJobsApi?.region,
      ),
    },
  };
}

function tertiaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.tertiary.baseUrl.decode(options.serverOptions?.tertiary?.baseUrl),
    variables: { region: serverSchemas.tertiary.region.decode(options.serverOptions?.tertiary?.region) },
  };
}

function quaternaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.quaternary.baseUrl.decode(options.serverOptions?.quaternary?.baseUrl),
    variables: { region: serverSchemas.quaternary.region.decode(options.serverOptions?.quaternary?.region) },
  };
}

function quinaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.quinary.baseUrl.decode(options.serverOptions?.quinary?.baseUrl),
    variables: { region: serverSchemas.quinary.region.decode(options.serverOptions?.quinary?.region) },
  };
}
