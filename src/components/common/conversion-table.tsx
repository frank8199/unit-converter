import { doConvert } from "@/lib/conversions/types";
import { formatNumber } from "@/lib/utils";
import type { ConversionPair } from "@/lib/conversions/types";
import type { Dictionary } from "@/app/[lang]/dictionaries";

interface ConversionTableProps {
  pair: ConversionPair;
  dict: Dictionary;
}

const tablePresets = Array.from({ length: 100 }, (_, i) => i + 1);

export default function ConversionTable({ pair, dict }: ConversionTableProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">
        {dict.table.title
          .replace("{from}", pair.from.name)
          .replace("{to}", pair.to.name)}
      </h2>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="px-4 py-2.5 text-start font-medium">
                {dict.table.colFrom
                  .replace("{from}", pair.from.name)
                  .replace("{fromSymbol}", pair.from.symbol)}
              </th>
              <th className="px-4 py-2.5 text-start font-medium">
                {dict.table.colTo
                  .replace("{to}", pair.to.name)
                  .replace("{toSymbol}", pair.to.symbol)}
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
