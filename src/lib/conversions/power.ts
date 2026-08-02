import type { ConversionCategory } from "./types";

export const powerCategory: ConversionCategory = {
  id: "power",
  name: "Power",
  description:
    "Convert between horsepower and kilowatts. Common for engines and motors.",
  icon: "zap",
  sceneIds: ["automotive"],
  pairs: [
    {
      id: "hp-to-kw",
      from: { symbol: "hp", name: "Horsepower (Mechanical)", system: "imperial" },
      to: { symbol: "kW", name: "Kilowatts", system: "metric" },
      formula: "1 hp = 0.7457 kW",
      factor: 0.74569987158,
      type: "linear",
      quickPresets: [50, 100, 150, 200, 300, 400, 500],
    },
    {
      id: "kw-to-hp",
      from: { symbol: "kW", name: "Kilowatts", system: "metric" },
      to: { symbol: "hp", name: "Horsepower (Mechanical)", system: "imperial" },
      formula: "1 kW = 1.34102 hp",
      factor: 1 / 0.74569987158,
      type: "linear",
      quickPresets: [50, 75, 100, 150, 200, 300],
    },
  ],
};
