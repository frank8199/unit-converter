import { doConvert } from "@/lib/conversions/types";
import { formatNumber } from "@/lib/utils";
import type { ConversionPair } from "@/lib/conversions/types";

interface ConversionTableProps {
  pair: ConversionPair;
}

const tablePresets = Array.from({ length: 100 }, (_, i) => i + 1);

export default function ConversionTable({ pair }: ConversionTableProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">
        {pair.from.name} to {pair.to.name} Quick Reference
      </h2>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="px-4 py-2.5 text-left font-medium">
                {pair.from.name} ({pair.from.symbol})
              </th>
              <th className="px-4 py-2.5 text-left font-medium">
                {pair.to.name} ({pair.to.symbol})
              </th>
            </tr>
          </thead>
          <tbody>
            {tablePresets.map((val) => (
              <tr
                key={val}
                className="border-t hover:bg-muted/30 transition-colors"
              >
                <td className="px-4 py-2">{val}</td>
                <td className="px-4 py-2 font-medium">
                  {formatNumber(doConvert(val, pair), 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
