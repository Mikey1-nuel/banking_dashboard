"use client";

import { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import { useTheme } from "next-themes";
import "@/app/lib/chartSetup";

export default function WeeklyOrMonthlyOverview() {
  const [view, setView] = useState<"week" | "month">("week");
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const isDark = theme === "dark";

  // Labels depending on the selected view
  const labels =
    view === "week"
      ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

  const data = {
    labels,
    datasets: [
      {
        label: "This Week",
        data:
          view === "week"
            ? [12, 19, 7, 15, 10, 20, 14]
            : [120, 190, 170, 150, 100, 200, 140],
        backgroundColor: "rgba(34,197,94,0.7)",
        categoryPercentage: 0.6,
        barPercentage: 0.7,
        borderRadius: { topLeft: 8, topRight: 8 },
        borderSkipped: false,
      },
      {
        label: "Last Week",
        data:
          view === "week"
            ? [8, 14, 10, 12, 9, 16, 11]
            : [80, 140, 100, 120, 90, 160, 110],
        backgroundColor: "rgba(59,130,246,0.7)",
        categoryPercentage: 0.6,
        barPercentage: 0.7,
        borderRadius: { topLeft: 8, topRight: 8 },
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: view === "week" ? "Weekly Overview" : "Monthly Overview",
        color: isDark ? "#e5e7eb" : "#111827",
        font: { size: 12, weight: 600 },
      },
    },
    scales: {
      x: {
        ticks: { color: isDark ? "#d1d5db" : "#6b7280", font: { size: 10 } },
        grid: { display: false },
      },
      y: {
        ticks: { color: isDark ? "#d1d5db" : "#6b7280", font: { size: 10 } },
        grid: { color: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)" },
      },
    },
  };

  return (
    <section
      className="bg-white dark:bg-gray-800 shadow p-4 rounded-[20px]"
      role="region"
      aria-label={`${view === "week" ? "Weekly" : "Monthly"} Overview Chart`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        {/* Custom Legend */}
        <div className="flex gap-x-4 text-[11px]">
          <div className="flex items-center gap-x-1">
            <span className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-gray-500 dark:text-gray-300">This Week</span>
          </div>
          <div className="flex items-center gap-x-1">
            <span className="w-2 h-2 bg-blue-500 rounded-full" />
            <span className="text-gray-500 dark:text-gray-300">Last Week</span>
          </div>
        </div>

        {/* View Selector */}
        <select
          value={view}
          onChange={(e) => setView(e.target.value as "week" | "month")}
          className="text-[11px] px-2 py-1 border rounded dark:bg-gray-700 dark:text-white"
          aria-label="Select weekly or monthly view"
        >
          <option value="week">Week</option>
          <option value="month">Month</option>
        </select>
      </div>

      {/* Chart */}
      <div className="h-[220px]">
        <Bar data={data} options={options} />
      </div>
    </section>
  );
}
