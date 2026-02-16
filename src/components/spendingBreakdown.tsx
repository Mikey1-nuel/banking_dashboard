"use client";

import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function SpendingBreakdown() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const isDark = theme === "dark";

  // 🔹 Data user cares about
  const items = [
    { label: "Savings", value: 45, color: "#22c55e" },
    { label: "Investments", value: 30, color: "#3b82f6" },
    { label: "Expenses", value: 15, color: "#f97316" },
    { label: "Fees", value: 10, color: "#ef4444" },
  ];

  // 🔹 Highlight smallest slice
  const minValue = Math.min(...items.map((i) => i.value));

  const data = {
    labels: items.map((i) => i.label),
    datasets: [
      {
        data: items.map((i) => i.value),
        backgroundColor: items.map((i) => i.color),
        borderWidth: 0,
        spacing: 0,
        offset: items.map((i) => (i.value === minValue ? 18 : 0)), // highlight smallest
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    cutout: "60%",
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx: any) => `${ctx.label}: ${ctx.raw}%`,
        },
      },
    },
  };

  return (
    <section
      className="flex flex-col items-start gap-y-4 bg-white dark:bg-gray-800 shadow rounded-[20px] p-4"
      role="region"
      aria-label="Spending Breakdown Chart"
    >
      <h4 className="text-[14px] font-semibold text-gray-900 dark:text-gray-100">
        Outcome Categories
      </h4>

      <div className="flex items-start gap-6">
        {/* Chart */}
        <div
          className="w-[220px] h-[220px] shrink-0"
          role="img"
          aria-label="Doughnut chart showing spending breakdown"
        >
          <Doughnut data={data} options={options} />
        </div>

        {/* Legends */}
        <div className="flex-1 flex flex-col gap-3 text-[14px]">
          <p className="text-gray-400 dark:text-gray-400 font-medium">Legend</p>
          {items.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3"
              role="listitem"
            >
              <span
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-gray-600 dark:text-gray-300 flex-1">
                {item.label}
              </span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {item.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
