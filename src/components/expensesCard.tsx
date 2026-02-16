import { Chart } from "react-chartjs-2";
import "@/app/lib/chartSetup";
import Image from "next/image";
import { useTheme } from "next-themes";

const expensesData = {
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
      label: "Daily Expenses",
      data: [3000, 7000, 12000, 18000, 22000, 25000, 45000],
      backgroundColor: "rgba(239,68,68,0.6)",
    },
    {
      type: "line" as const,
      label: "Trend",
      data: [3000, 7000, 12000, 18000, 22000, 25000, 45000],
      borderColor: "#ef4444",
      borderWidth: 1,
    },
  ],
};

export default function ExpensesCard() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className="bg-white dark:bg-gray-800 shadow p-4 rounded-[20px]"
      aria-label="Expenses Overview Card"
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
              alt="Expenses icon"
              width={20}
              height={20}
            />
          </div>
          <div className="flex flex-col items-start">
            <p className="text-[10px] font-semibold text-red-600 dark:text-red-400">
              Expenses
            </p>
            <h2 className="text-[16px] font-bold text-red-600 dark:text-red-400">
              $150,000
            </h2>
          </div>
        </div>
        <div className="flex flex-col items-end text-right">
          <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-300">
            8.2% higher
          </span>
          <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-300">
            than last month
          </p>
        </div>
      </div>

      {/* Chart */}
      <div
        className="mt-4 h-[6rem] w-full"
        role="img"
        aria-label="Bar chart showing daily expenses trend"
      >
        <Chart
          type="bar"
          data={expensesData}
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
                display: true, // show legend for screen reader context
                labels: {
                  color: isDark ? "#fff" : "#000",
                  font: { size: 10 },
                },
              },
              tooltip: {
                callbacks: {
                  label: (context) => `$${context.raw}`, // clearer tooltip values
                },
              },
            },
          }}
        />
      </div>
    </section>
  );
}
