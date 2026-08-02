import { lengthCategory } from "./length";
import { weightCategory } from "./weight";
import { temperatureCategory } from "./temperature";
import { volumeCategory } from "./volume";
import { areaCategory } from "./area";
import { speedCategory } from "./speed";
import { pressureCategory } from "./pressure";
import { fuelCategory } from "./fuel";
import { powerCategory } from "./power";
import { torqueCategory } from "./torque";
import { dataCategory } from "./data";
import { timeCategory } from "./time";
import { frequencyCategory } from "./frequency";
import { angleCategory } from "./angle";
import { energyCategory } from "./energy";
import { forceCategory } from "./force";
import { densityCategory } from "./density";
import type { ConversionCategory, ConversionPair } from "./types";

export const conversionRegistry: ConversionCategory[] = [
  lengthCategory,
  weightCategory,
  temperatureCategory,
  volumeCategory,
  areaCategory,
  speedCategory,
  pressureCategory,
  fuelCategory,
  powerCategory,
  torqueCategory,
  dataCategory,
  timeCategory,
  frequencyCategory,
  angleCategory,
  energyCategory,
  forceCategory,
  densityCategory,
];

export function getAllPairs(): (ConversionPair & { categoryId: string })[] {
  return conversionRegistry.flatMap((cat) =>
    cat.pairs.map((pair) => ({ ...pair, categoryId: cat.id }))
  );
}

export function getPair(categoryId: string, slug: string): ConversionPair | null {
  const cat = conversionRegistry.find((c) => c.id === categoryId);
  if (!cat) return null;
  return cat.pairs.find((p) => p.id === slug) ?? null;
}

export function getCategory(categoryId: string): ConversionCategory | null {
  return conversionRegistry.find((c) => c.id === categoryId) ?? null;
}

export function getRelatedPairs(
  categoryId: string,
  currentSlug: string,
  count: number = 4
): (ConversionPair & { categoryId: string; categoryName: string })[] {
  const currentCat = conversionRegistry.find((c) => c.id === categoryId);
  const others: (ConversionPair & { categoryId: string; categoryName: string })[] = [];

  if (currentCat) {
    const same = currentCat.pairs
      .filter((p) => p.id !== currentSlug)
      .slice(0, count)
      .map((p) => ({
        ...p,
        categoryId: currentCat.id,
        categoryName: currentCat.name,
      }));
    others.push(...same);
  }

  const remaining = count - others.length;
  if (remaining > 0) {
    const rest = conversionRegistry
      .filter((c) => c.id !== categoryId)
      .flatMap((c) =>
        c.pairs
          .slice(0, 2)
          .map((p) => ({ ...p, categoryId: c.id, categoryName: c.name }))
      )
      .slice(0, remaining);
    others.push(...rest);
  }

  return others;
}
