export const CONFIG_TYPES = {
  STRING: "string",
  BOOL: "bool",
  DATETIME: "DateTime",
} as const;

export type ConfigType = (typeof CONFIG_TYPES)[keyof typeof CONFIG_TYPES];

export const PLEASE_FILL_VALUE = "[PLEASE FILL VALUE]";
