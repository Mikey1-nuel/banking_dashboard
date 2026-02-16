import UserProfileCard from "@/components/userProfileCard";
import WeeklyOrMonthlyOverview from "@/components/weekMonthOverview";
import SpendingBreakdown from "@/components/spendingBreakdown";
import LatestTransactions from "@/components/latestTransactions";

export default function DashboardPage() {
  return (
    <main className="flex flex-col gap-y-6">
      <h2 className="text-2xl font-bold">Overview</h2>
      <UserProfileCard />
      <div className="grid grid-cols-2 gap-x-6">
        <WeeklyOrMonthlyOverview />
        <SpendingBreakdown />
      </div>

      <div className="grid grid-cols-3 gap-x-6">
        <div className="col-span-2">
          <LatestTransactions />
        </div>
      </div>

      {/* <div className="grid grid-cols-[2fr_1fr] gap-x-6">
        <LatestTransactions />
        <SpendingBreakdown />
      </div> */}
    </main>
  );
}
