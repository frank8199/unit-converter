import type { ConversionCategory } from "./types";

export const temperatureCategory: ConversionCategory = {
  id: "temperature",
  name: "Temperature",
  description:
    "Convert between Fahrenheit and Celsius. Temperature uses a non-linear formula — not just simple multiplication.",
  icon: "thermometer",
  sceneIds: ["cooking"],
  pairs: [
    {
      id: "fahrenheit-to-celsius",
      from: { symbol: "°F", name: "Fahrenheit", system: "imperial" },
      to: { symbol: "°C", name: "Celsius", system: "metric" },
      formula: "°C = (°F − 32) × 5/9",
      factor: 0,
      type: "fahrenheit-to-celsius",
      quickPresets: [32, 50, 68, 86, 98.6, 212, 350, 400, 450],
    },
    {
      id: "celsius-to-fahrenheit",
      from: { symbol: "°C", name: "Celsius", system: "metric" },
      to: { symbol: "°F", name: "Fahrenheit", system: "imperial" },
      formula: "°F = (°C × 9/5) + 32",
      factor: 0,
      type: "celsius-to-fahrenheit",
      quickPresets: [0, 10, 20, 25, 30, 37, 100, 180, 200, 230],
    },
  ],
};
