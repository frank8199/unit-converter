import type { ConversionCategory } from "./types";

export const torqueCategory: ConversionCategory = {
  id: "torque",
  name: "Torque",
  description:
    "Convert between pound-feet and Newton-meters. Common for automotive torque specs.",
  icon: "rotate-cw",
  sceneIds: ["automotive"],
  pairs: [
    {
      id: "lb-ft-to-nm",
      from: { symbol: "lb-ft", name: "Pound-Feet", system: "imperial" },
      to: { symbol: "Nm", name: "Newton-Meters", system: "metric" },
      formula: "1 lb-ft = 1.35582 Nm",
      factor: 1.35581794833,
      type: "linear",
      quickPresets: [50, 100, 200, 300, 400, 500],
    },
    {
      id: "nm-to-lb-ft",
      from: { symbol: "Nm", name: "Newton-Meters", system: "metric" },
      to: { symbol: "lb-ft", name: "Pound-Feet", system: "imperial" },
      formula: "1 Nm = 0.737562 lb-ft",
      factor: 1 / 1.35581794833,
      type: "linear",
      quickPresets: [50, 100, 200, 300, 400, 500],
    },
  ],
};
