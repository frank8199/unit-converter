import type { ConversionCategory } from "./types";

export const speedCategory: ConversionCategory = {
  id: "speed",
  name: "Speed",
  description:
    "Convert between miles per hour and kilometers per hour.",
  icon: "gauge",
  sceneId: "travel",
  pairs: [
    {
      id: "mph-to-kmh",
      from: { symbol: "mph", name: "Miles per Hour", system: "imperial" },
      to: { symbol: "km/h", name: "Kilometers per Hour", system: "metric" },
      formula: "1 mph = 1.609344 km/h",
      factor: 1.609344,
      type: "linear",
      quickPresets: [5, 30, 55, 65, 75, 100, 150],
    },
    {
      id: "kmh-to-mph",
      from: { symbol: "km/h", name: "Kilometers per Hour", system: "metric" },
      to: { symbol: "mph", name: "Miles per Hour", system: "imperial" },
      formula: "1 km/h = 0.621371 mph",
      factor: 1 / 1.609344,
      type: "linear",
      quickPresets: [10, 50, 80, 100, 120, 200],
    },
  ],
};
