import { Chart } from "react-chartjs-2";
import "@/app/lib/chartSetup";
import Image from "next/image";
import { useTheme } from "next-themes";

const incomeData = {
  labels: [
    "Nov 01",
    "Nov 05",
    "Nov 10",
    "Nov 15",
    "Nov 20",
    "Nov 25",
    "Nov 30",
  ],
  datasets: [
    {
      type: "bar" as const,
      label: "Daily Income",
      data: [5000, 15000, 20000, 25000, 30000, 40000, 65000],
      backgroundColor: "rgba(34,197,94,0.6)",
    },
    {
      type: "line" as const,
      label: "Trend",
      data: [5000, 15000, 20000, 25000, 30000, 40000, 65000],
      borderColor: "#22c55e",
      borderWidth: 2,
    },
  ],
};

export default function IncomeCard() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className="bg-white dark:bg-gray-800 shadow p-4 rounded-[20px]"
      aria-label="Income Overview Card"
      role="region"
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-x-2">
          <div
            className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-r from-yellow-500 to-orange-600"
            aria-hidden="true"
          >
            <Image
              src="/transfer3.png"
              alt="Income icon"
              width={20}
              height={20}
            />
          </div>
          <div className="flex flex-col items-start">
            <p className="text-[10px] font-semibold text-green-600 dark:text-green-400">
              Income
            </p>
            <h2 className="text-[16px] font-bold text-green-600 dark:text-green-400">
              $200,000
            </h2>
          </div>
        </div>
        <div className="flex flex-col items-end text-right">
          <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-300">
            +12.5%
          </span>
          <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-300">
            last month
          </p>
        </div>
      </div>

      {/* Chart */}
      <div
        className="mt-4 h-[6rem] w-full"
        role="img"
        aria-label="Bar chart showing daily income and trend for November"
      >
        <Chart
          type="bar"
          data={incomeData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: {
                ticks: {
                  color: isDark ? "#fff" : "#000",
                  font: { size: 8 },
                },
                grid: {
                  color: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)",
                },
              },
              y: {
                ticks: {
                  color: isDark ? "#fff" : "#000",
                  font: { size: 8 },
                  callback: (value) => `$${value}`, // improves screen reader interpretation
                },
                grid: {
                  color: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)",
                },
              },
            },
            plugins: {
              legend: {
                display: true, // show legend for context
                labels: {
                  color: isDark ? "#fff" : "#000",
                  font: { size: 10 },
                },
              },
              tooltip: {
                callbacks: {
                  label: (context) => `$${context.raw}`, // clearer tooltip for screen readers
                },
              },
            },
          }}
        />
      </div>
    </section>
  );
}
