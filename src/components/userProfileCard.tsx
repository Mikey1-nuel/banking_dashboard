"use client";
import UserBalanceCard from "./userBalanceCard";
import IncomeCard from "./incomeCard";
import ExpensesCard from "./expensesCard";
import { User } from "lucide-react";

export default function UserProfileCard() {
  return (
    <main className="grid grid-cols-3 gap-x-6">
      <UserBalanceCard />
      <IncomeCard />
      <ExpensesCard />
    </main>
  );
}
