import type { ConversionCategory } from "./types";

export const fuelCategory: ConversionCategory = {
  id: "fuel",
  name: "Fuel Economy",
  description:
    "Convert between MPG (US), MPG (UK) and L/100km. Note: MPG is a reciprocal unit — higher is better.",
  icon: "fuel",
  sceneIds: ["automotive"],
  pairs: [
    {
      id: "mpg-us-to-lper100km",
      from: { symbol: "MPG (US)", name: "Miles per Gallon (US)", system: "imperial" },
      to: { symbol: "L/100km", name: "Liters per 100 km", system: "metric" },
      formula: "L/100km = 235.215 ÷ MPG (US)",
      factor: 235.214583,
      type: "reciprocal",
      quickPresets: [15, 20, 25, 30, 35, 40, 50],
    },
    {
      id: "lper100km-to-mpg-us",
      from: { symbol: "L/100km", name: "Liters per 100 km", system: "metric" },
      to: { symbol: "MPG (US)", name: "Miles per Gallon (US)", system: "imperial" },
      formula: "MPG (US) = 235.215 ÷ L/100km",
      factor: 235.214583,
      type: "reciprocal",
      quickPresets: [4, 6, 8, 10, 12, 15],
    },
    {
      id: "mpg-uk-to-lper100km",
      from: { symbol: "MPG (UK)", name: "Miles per Gallon (UK)", system: "imperial" },
      to: { symbol: "L/100km", name: "Liters per 100 km", system: "metric" },
      formula: "L/100km = 282.481 ÷ MPG (UK)",
      factor: 282.480936,
      type: "reciprocal",
      quickPresets: [20, 30, 40, 50, 60, 70],
    },
    {
      id: "lper100km-to-mpg-uk",
      from: { symbol: "L/100km", name: "Liters per 100 km", system: "metric" },
      to: { symbol: "MPG (UK)", name: "Miles per Gallon (UK)", system: "imperial" },
      formula: "MPG (UK) = 282.481 ÷ L/100km",
      factor: 282.480936,
      type: "reciprocal",
      quickPresets: [4, 6, 8, 10, 12, 15],
    },
  ],
};
