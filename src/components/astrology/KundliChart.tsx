"use client";

import React from "react";
import { KundliChartProps, HouseData } from "@/lib/astrology/types";

const KundliChart: React.FC<KundliChartProps> = ({
  chartStyle,
  lagnaSign,
  houses,
}) => {
  if (chartStyle === "south") {
    // TODO: Implement proper South Indian style later
  }

  // Simple placeholder North Indian style as a square with diagonals
  return (
    <div className="w-full max-w-md mx-auto">
      <h3 className="mb-2 text-center text-lg font-semibold">
        Lagna Chart (D1) – Lagna: {lagnaSign}
      </h3>
      <div className="relative aspect-square border border-gray-400">
        {/* Diagonal lines */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 border-t border-gray-300 rotate-45 origin-center" />
          <div className="absolute inset-0 border-t border-gray-300 -rotate-45 origin-center" />
        </div>
        {/* Houses – simple grid approximation */}
        <div className="absolute inset-2 grid grid-cols-3 grid-rows-3 text-xs">
          {getNorthHouseOrder(houses).map((house, idx) => (
            <div
              key={house.houseNumber}
              className={[
                "flex flex-col items-center justify-center border border-gray-200 p-1 text-center",
                house.houseNumber === 1 ? "bg-amber-50 border-amber-400" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <div className="font-semibold">
                H{house.houseNumber} • {house.sign || "-"}
              </div>
              <div className="mt-1 flex flex-wrap justify-center gap-1">
                {house.planets.length === 0 ? (
                  <span className="text-gray-400">–</span>
                ) : (
                  house.planets.map((p) => (
                    <span
                      key={p}
                      className="rounded px-1 text-[10px] font-medium"
                    >
                      {p}
                    </span>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

function getNorthHouseOrder(houses: HouseData[]): HouseData[] {
  // For now, just return houses 1–9 mapped into 3x3 grid.
  // Later you can refine mapping to true North Indian style.
  const byNumber: Record<number, HouseData> = {};
  houses.forEach((h) => (byNumber[h.houseNumber] = h));
  const dummy = (n: number): HouseData =>
    byNumber[n] || { houseNumber: n, sign: "", planets: [] };
  return [
    dummy(3),
    dummy(2),
    dummy(1),
    dummy(4),
    dummy(12),
    dummy(11),
    dummy(5),
    dummy(6),
    dummy(7),
  ];
}

export default KundliChart;
