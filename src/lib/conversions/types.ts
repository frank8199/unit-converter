export interface ConversionUnit {
  symbol: string;
  name: string;
  system: "imperial" | "metric";
}

export type ConversionType =
  | "linear"
  | "celsius-to-fahrenheit"
  | "fahrenheit-to-celsius"
  | "reciprocal";

export interface ConversionPair {
  id: string;
  from: ConversionUnit;
  to: ConversionUnit;
  formula: string;
  factor: number;
  type: ConversionType;
  quickPresets: number[];
}

export interface ConversionCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  sceneIds: string[];
  pairs: ConversionPair[];
}

export interface SceneCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

/** Client-safe conversion: converts from "from" unit to "to" unit. */
export function doConvert(value: number, pair: { factor: number; type: ConversionType }): number {
  switch (pair.type) {
    case "fahrenheit-to-celsius":
      return ((value - 32) * 5) / 9;
    case "celsius-to-fahrenheit":
      return (value * 9) / 5 + 32;
    case "reciprocal":
      return pair.factor / value;
    default:
      return value * pair.factor;
  }
}

/** Client-safe reverse conversion: converts from "to" unit back to "from" unit. */
export function doReverse(value: number, pair: { factor: number; type: ConversionType }): number {
  switch (pair.type) {
    case "fahrenheit-to-celsius":
      return (value * 9) / 5 + 32;
    case "celsius-to-fahrenheit":
      return ((value - 32) * 5) / 9;
    case "reciprocal":
      return pair.factor / value;
    default:
      return value / pair.factor;
  }
}
