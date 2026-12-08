import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedConfigurationSchema, type AdvancedConfiguration } from "./advanced-configuration.js";
import { cellTowersSchema, type CellTowers } from "./cell-towers.js";
import { gnssMultiFrameSchema, type GnssMultiFrame } from "./gnss-multi-frame.js";
import { gnssSchema, type Gnss } from "./gnss.js";
import { ipSchema, type Ip } from "./ip.js";
import { wiFiAccessPointSchema, type WiFiAccessPoint } from "./wi-fi-access-point.js";

export type PositionEstimateRequest = {
  /**
   * Retrieves an estimated device position by resolving WLAN measurement data. The position is
   * resolved using HERE's Wi-Fi based solver.
   */
  wiFiAccessPoints?: WiFiAccessPoint[];
  cellTowers?: CellTowers;
  ip?: Ip;
  gnss?: Gnss;
  gnssMultiFrame?: GnssMultiFrame;
  /**
   * Optional information that specifies the time when the position information will be resolved. It
   * uses the Unix timestamp format. If not specified, the time at which the request was received
   * will be used.
   */
  timestamp?: Date;
  advancedConfiguration?: AdvancedConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionEstimateRequestSchema: Schema<PositionEstimateRequest> =
  s.object<PositionEstimateRequest>(
    {
      wiFiAccessPoints: s.optional(s.array(s.lazy(() => wiFiAccessPointSchema))),
      cellTowers: s.optional(s.lazy(() => cellTowersSchema)),
      ip: s.optional(s.lazy(() => ipSchema)),
      gnss: s.optional(s.lazy(() => gnssSchema)),
      gnssMultiFrame: s.optional(s.lazy(() => gnssMultiFrameSchema)),
      timestamp: s.optional(s.dateTime()),
      advancedConfiguration: s.optional(s.lazy(() => advancedConfigurationSchema)),
      _keysMap: {
        wiFiAccessPoints: "WiFiAccessPoints",
        cellTowers: "CellTowers",
        ip: "Ip",
        gnss: "Gnss",
        gnssMultiFrame: "GnssMultiFrame",
        timestamp: "Timestamp",
        advancedConfiguration: "AdvancedConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
