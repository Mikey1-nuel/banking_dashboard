"use client";

import { BsThreeDotsVertical } from "react-icons/bs";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";

export default function LatestTransactions() {
  const transactions = [
    {
      id: 1,
      title: "Salary Payment",
      type: "credit",
      name: "Company Ltd",
      transactionType: "Credit",
      amount: 250000,
      date: "January 5, 2026",
      time: "10:30 AM",
      status: "Completed",
    },
    {
      id: 2,
      title: "Electricity Bill",
      type: "debit",
      name: "Power Holding",
      transactionType: "Debit",
      amount: 15000,
      date: "January 4, 2026",
      time: "08:15 PM",
      status: "Pending",
    },
    {
      id: 3,
      title: "Shopping",
      type: "debit",
      name: "SuperMart",
      transactionType: "Debit",
      amount: 35000,
      date: "January 3, 2026",
      time: "02:45 PM",
      status: "Completed",
    },
    {
      id: 4,
      title: "Transfer Received",
      type: "credit",
      name: "John Doe",
      transactionType: "Credit",
      amount: 50000,
      date: "January 2, 2026",
      time: "11:00 AM",
      status: "Completed",
    },
    {
      id: 5,
      title: "Internet Subscription",
      type: "debit",
      name: "ISP Nigeria",
      transactionType: "Debit",
      amount: 20000,
      date: "January 1, 2026",
      time: "09:20 AM",
      status: "Failed",
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-[20px] py-4">
      <h2 className="text-[14px] font-semibold mb-4 dark:text-white px-4">
        Latest Transactions
      </h2>

      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {transactions.map((tx, index) => (
          <div
            key={tx.id}
            className={`grid grid-cols-[3fr_3fr_1fr_auto] items-center gap-4 p-4 ${
              index % 2 === 0
                ? "bg-white dark:bg-gray-700"
                : "bg-gray-50 dark:bg-gray-900"
            }`}
          >
            {/* COLUMN 1 — ICON + TITLE */}
            <div className="flex items-center gap-4">
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full ${
                  tx.type === "credit"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {tx.type === "credit" ? <FaArrowDown /> : <FaArrowUp />}
              </div>

              <div>
                <p className="font-semibold dark:text-white text-[12px]">{tx.title}</p>
                <p className="text-gray-500 dark:text-gray-300 text-[12px]">
                  {tx.name} • {tx.transactionType}
                </p>
              </div>
            </div>

            {/* COLUMN 2 — AMOUNT + DATE */}
            <div className=" flex items-center text-right gap-4">
              <p
                className={`font-bold text-[12px] ${
                  tx.type === "credit" ? "text-green-600" : "text-red-600"
                }`}
              >
                ${tx.amount.toLocaleString()}
              </p>
              <div className="flex flex-col items-start">
                <p className="text-gray-500 dark:text-gray-300 text-[12px]">
                  {tx.date}
                </p>
                <p className="text-gray-500 dark:text-gray-300 text-[12px]">
                  {tx.time}
                </p>
              </div>
            </div>

            {/* COLUMN 3 — STATUS */}
            <span
              className={`font-medium text-left text-[12px] ${
                tx.status === "Completed"
                  ? "text-green-600"
                  : tx.status === "Pending"
                  ? "text-yellow-600"
                  : "text-red-600"
              }`}
            >
              {tx.status}
            </span>

            {/* COLUMN 4 — OPTIONS */}
            <BsThreeDotsVertical className="cursor-pointer text-gray-500 dark:text-gray-300" />
          </div>
        ))}
      </div>
    </div>
  );
}

