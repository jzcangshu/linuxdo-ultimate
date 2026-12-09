import type { Settings } from "./types";

export const DEFAULT_SETTINGS: Settings = {
  schemaVersion: 5,
  enabled: true,
  layoutPreference: "auto",
  tabsEnabled: true,
  tabPresentation: "horizontal",
  verticalTabsAutoCollapse: true,
  groupVerticalTabs: false,
  restoreSession: false,
  colorizeTabs: true,
  cleanModeEnabled: true,
  minimalHidePosters: true,
  minimalHideNotices: true,
  minimalHideCategoryBadges: true,
  minimalHideTags: true,
  lowEndOptimizationEnabled: false,
  previewEnabled: false,
  creditEnabled: true,
  base64Enabled: true,
  autoBase64Enabled: true,
  externalLinksEnabled: true,
  previewClickMode: "double",
  maxLiveFrames: 3,
  maxOpenTabs: 50,
  paneSizes: { sidebar: 216, listRatio: 0.35 },
  dualPaneSizes: { sidebar: 216, listRatio: 0.35 },
};

export const SESSION_SCHEMA_VERSION = 1 as const;
export const SETTINGS_KEY = "linuxdo-ultimate:settings";
export const SESSION_KEY_PREFIX = "linuxdo-ultimate:session:";
export const SESSION_ID_KEY = "linuxdo-ultimate:session-id";
export const SESSION_OWNER_KEY_PREFIX = "linuxdo-ultimate:session-owner:";
export const SESSION_INDEX_KEY = "linuxdo-ultimate:session-index";
export const LATEST_SESSION_KEY = "linuxdo-ultimate:latest-session";
export const LATEST_SESSION_CANDIDATE_KEY = "linuxdo-ultimate:latest-session-candidate";

export function normalizeSettings(value: unknown): Settings {
  if (!value || typeof value !== "object") return structuredClone(DEFAULT_SETTINGS);
  const source = value as Omit<Partial<Settings>, "schemaVersion"> & { schemaVersion?: number; hidePosters?: unknown };
  const preservesSessionChoice = source.schemaVersion === 2
    || source.schemaVersion === 3
    || source.schemaVersion === 4
    || source.schemaVersion === DEFAULT_SETTINGS.schemaVersion;
  const cleanModeEnabled = source.schemaVersion === 3
    || source.schemaVersion === 4
    || source.schemaVersion === DEFAULT_SETTINGS.schemaVersion
    ? source.cleanModeEnabled !== false
    : source.cleanModeEnabled === true || source.hidePosters !== false;
  const hasMinimalOptions = source.schemaVersion === 4 || source.schemaVersion === DEFAULT_SETTINGS.schemaVersion;
  const paneSizes = source.paneSizes && typeof source.paneSizes === "object"
    ? source.paneSizes as Partial<Settings["paneSizes"]> & { list?: unknown }
    : {};
  const dualPaneSizes = source.dualPaneSizes && typeof source.dualPaneSizes === "object"
    ? source.dualPaneSizes as Partial<Settings["dualPaneSizes"]>
    : {};
  return {
    ...DEFAULT_SETTINGS,
    enabled: true,
    layoutPreference: source.layoutPreference === "two" || source.layoutPreference === "three" ? source.layoutPreference : "auto",
    tabsEnabled: source.tabsEnabled !== false,
    tabPresentation: source.tabPresentation === "vertical" ? "vertical" : "horizontal",
    verticalTabsAutoCollapse: source.verticalTabsAutoCollapse !== false,
    groupVerticalTabs: source.groupVerticalTabs === true,
    restoreSession: preservesSessionChoice && source.restoreSession === true,
    colorizeTabs: source.colorizeTabs !== false,
    cleanModeEnabled,
    minimalHidePosters: hasMinimalOptions ? source.minimalHidePosters !== false : true,
    minimalHideNotices: hasMinimalOptions ? source.minimalHideNotices !== false : true,
    minimalHideCategoryBadges: hasMinimalOptions ? source.minimalHideCategoryBadges !== false : true,
    minimalHideTags: hasMinimalOptions ? source.minimalHideTags !== false : true,
    lowEndOptimizationEnabled: source.lowEndOptimizationEnabled === true,
    previewEnabled: source.previewEnabled === true,
    creditEnabled: source.creditEnabled !== false,
    base64Enabled: source.base64Enabled !== false,
    autoBase64Enabled: typeof source.autoBase64Enabled === "boolean" ? source.autoBase64Enabled : source.base64Enabled !== false,
    externalLinksEnabled: source.externalLinksEnabled !== false,
    previewClickMode: source.previewClickMode === "single" ? "single" : "double",
    maxLiveFrames: clampSetting(source.maxLiveFrames, 1, 10, DEFAULT_SETTINGS.maxLiveFrames),
    maxOpenTabs: clampSetting(source.maxOpenTabs, 5, 50, DEFAULT_SETTINGS.maxOpenTabs),
    paneSizes: {
      sidebar: clampSetting(paneSizes.sidebar, 160, 360, DEFAULT_SETTINGS.paneSizes.sidebar),
      listRatio: clampRatio(paneSizes.listRatio, DEFAULT_SETTINGS.paneSizes.listRatio),
    },
    dualPaneSizes: {
      sidebar: clampSetting(dualPaneSizes.sidebar, 160, 360, DEFAULT_SETTINGS.dualPaneSizes.sidebar),
      listRatio: clampRatio(dualPaneSizes.listRatio, DEFAULT_SETTINGS.dualPaneSizes.listRatio),
    },
  };
}

function clampSetting(value: unknown, min: number, max: number, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.round(Math.min(max, Math.max(min, value)))
    : fallback;
}

function clampRatio(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.min(0.7, Math.max(0.3, value))
    : fallback;
}
