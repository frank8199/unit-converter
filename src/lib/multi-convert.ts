import type { ConversionPair, ConversionType } from "./conversions/types";
import { doConvert } from "./conversions/types";

interface UnitInfo {
  symbol: string;
  system: "imperial" | "metric";
}

interface Edge {
  to: string; // unit name
  factor: number;
  type: ConversionType;
  formula: string;
}

/** Build a lookup map from unit name to its symbol and system. */
function buildUnitMap(pairs: (ConversionPair & { categoryId?: string })[]) {
  const map = new Map<string, UnitInfo>();
  for (const p of pairs) {
    if (!map.has(p.from.name)) map.set(p.from.name, { symbol: p.from.symbol, system: p.from.system });
    if (!map.has(p.to.name)) map.set(p.to.name, { symbol: p.to.symbol, system: p.to.system });
  }
  return map;
}

/** Build adjacency graph from all pairs in a category.
 *  Each pair adds two directed edges: from→to (factor) and to→from (1/factor).
 *  Non-linear types (temperature, reciprocal) are NOT reversed. */
function buildGraph(pairs: (ConversionPair & { categoryId?: string })[]) {
  const graph = new Map<string, Edge[]>();

  function add(fromName: string, toName: string, factor: number, type: ConversionType, formula: string) {
    if (!graph.has(fromName)) graph.set(fromName, []);
    graph.get(fromName)!.push({ to: toName, factor, type, formula });
  }

  for (const p of pairs) {
    add(p.from.name, p.to.name, p.factor, p.type, p.formula);
    if (p.type === "linear") {
      add(p.to.name, p.from.name, 1 / p.factor, "linear", `1 ${p.to.symbol} = ${(1 / p.factor).toPrecision(6)} ${p.from.symbol}`);
    }
  }

  return graph;
}

export interface MultiResult {
  toName: string;
  toSymbol: string;
  system: "imperial" | "metric";
  value: number;
  formula: string;
}

/** For a given source unit and category pairs, compute conversions to all
 *  reachable units (via 1 or 2 hops for linear types). */
export function getMultiConversions(
  sourceUnit: { name: string; symbol: string; system: "imperial" | "metric" },
  sourceValue: number,
  allPairs: (ConversionPair & { categoryId?: string })[],
  decimal: number
): MultiResult[] {
  const graph = buildGraph(allPairs);
  const unitMap = buildUnitMap(allPairs);

  const direct = graph.get(sourceUnit.name) || [];

  const visited = new Set<string>();
  visited.add(sourceUnit.name);
  const results: MultiResult[] = [];

  for (const edge of direct) {
    if (visited.has(edge.to)) continue;
    visited.add(edge.to);
    const info = unitMap.get(edge.to);
    const val = doConvert(sourceValue, { factor: edge.factor, type: edge.type });
    results.push({
      toName: edge.to,
      toSymbol: info?.symbol ?? "",
      system: info?.system ?? "metric",
      value: Number(val.toFixed(decimal)),
      formula: edge.formula,
    });
  }

  // 2-hop: for each direct target, look at its neighbors
  if (sourceUnit.system === "imperial" || sourceUnit.system === "metric") {
    for (const e1 of direct) {
      if (e1.type !== "linear") continue;
      const midValue = doConvert(sourceValue, { factor: e1.factor, type: "linear" });
      const second = graph.get(e1.to) || [];
      for (const e2 of second) {
        if (visited.has(e2.to)) continue;
        if (e2.type !== "linear") continue;
        visited.add(e2.to);
        const info = unitMap.get(e2.to);
        const val = doConvert(midValue, { factor: e2.factor, type: "linear" });
        results.push({
          toName: e2.to,
          toSymbol: info?.symbol ?? "",
          system: info?.system ?? "metric",
          value: Number(val.toFixed(decimal)),
          formula: `via ${e1.to}`,
        });
      }
    }
  }

  return results.sort((a, b) => a.system.localeCompare(b.system) || a.toName.localeCompare(b.toName));
}
