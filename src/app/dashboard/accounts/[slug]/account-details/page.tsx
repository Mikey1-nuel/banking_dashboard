"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useTheme } from "next-themes";
// import "../../../../styles/virtual-card-details.css";

const accounts = [
  {
    slug: "main-savings",
    accountType: "Savings",
    balance: 500000,
    currency: "USD",
    maskedNumber: "•••• •••• •••• 1234",
    holderName: "Emmanuel Nwoye",
    bankName: "Zenith Bank",
    status: "Active",
    createdAt: "2023-05-12",
    lastTransaction: "2026-01-05",
    verified: true,
    nickname: "Main Savings",
  },
  {
    slug: "daily-expenses",
    accountType: "Checking",
    balance: 120000,
    currency: "USD",
    maskedNumber: "•••• •••• •••• 5678",
    holderName: "Emmanuel Nwoye",
    bankName: "GTBank",
    status: "Active",
    createdAt: "2023-06-01",
    lastTransaction: "2026-01-04",
    verified: true,
    nickname: "Daily Expenses",
  },
  {
    slug: "dollar-wallet",
    accountType: "USD Wallet",
    balance: 2300,
    currency: "USD",
    maskedNumber: "•••• •••• •••• 9012",
    holderName: "Emmanuel Nwoye",
    bankName: "Lotus Wallet",
    status: "Active",
    createdAt: "2023-07-15",
    lastTransaction: "2026-01-03",
    verified: true,
    nickname: "Dollar Wallet",
  },
  {
    slug: "biz-account",
    accountType: "Business Account",
    balance: 1500000,
    currency: "USD",
    maskedNumber: "•••• •••• •••• 3456",
    holderName: "Mizpah Iwuoha",
    bankName: "Access Bank",
    status: "Active",
    createdAt: "2023-08-20",
    lastTransaction: "2026-01-02",
    verified: true,
    nickname: "Biz Account",
  },
  {
    slug: "stock-&-bonds",
    accountType: "Investment Wallet",
    balance: 750000,
    currency: "USD",
    maskedNumber: "•••• •••• •••• 7890",
    holderName: "Emmanuel Nwoye",
    bankName: "Lotus Invest",
    status: "Active",
    createdAt: "2023-09-10",
    lastTransaction: "2026-01-01",
    verified: true,
    nickname: "Stocks & Bonds",
  },
  {
    slug: "travel-funds",
    accountType: "Euro Wallet",
    balance: 1200,
    currency: "EUR",
    maskedNumber: "•••• •••• •••• 1122",
    holderName: "Emmanuel Nwoye",
    bankName: "Lotus Wallet",
    status: "Active",
    createdAt: "2023-10-05",
    lastTransaction: "2025-12-30",
    verified: true,
    nickname: "Travel Funds",
  },
  {
    slug: "car-loan",
    accountType: "Loan Account",
    balance: -200000,
    currency: "USD",
    maskedNumber: "•••• •••• •••• 3344",
    holderName: "Emmanuel Nwoye",
    bankName: "UBA",
    status: "Active",
    createdAt: "2023-11-01",
    lastTransaction: "2025-12-28",
    verified: false,
    nickname: "Car Loan",
  },
  {
    slug: "family-account",
    accountType: "Joint Account",
    balance: 600000,
    currency: "USD",
    maskedNumber: "•••• •••• •••• 5566",
    holderName: "Emmanuel & Mizpah",
    bankName: "First Bank",
    status: "Active",
    createdAt: "2023-12-01",
    lastTransaction: "2025-12-27",
    verified: true,
    nickname: "Family Account",
  },
  {
    slug: "ethereum-wallet",
    accountType: "Crypto Wallet",
    balance: 2.5,
    currency: "ETH",
    maskedNumber: "•••• •••• •••• 7788",
    holderName: "Emmanuel Nwoye",
    bankName: "MetaMask",
    status: "Active",
    createdAt: "2024-01-10",
    lastTransaction: "2025-12-25",
    verified: true,
    nickname: "Ethereum Wallet",
  },
  {
    slug: "refunds",
    accountType: "Tax Refund Account",
    balance: 100000,
    currency: "USD",
    maskedNumber: "•••• •••• •••• 9900",
    holderName: "Emmanuel Nwoye",
    bankName: "Federal Treasury",
    status: "Pending",
    createdAt: "2024-02-01",
    lastTransaction: "2025-12-20",
    verified: false,
    nickname: "Refunds",
  },
];

export default function AccountDetails() {
  const { slug } = useParams();
  const account = accounts.find((a) => a.slug === slug);
  const [flipped, setFlipped] = useState(false);
  const [showBalance, setShowBalance] = useState(false);
  const [freeze, setFreeze] = useState(false);
  const [active, setActive] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  if (!account)
    return <div className="card-details-container">Card not found</div>;

  type AccountStatus = "pending" | "active";

  function getAccountStatusStyles(status: AccountStatus, isDark: boolean) {
    const variants: Record<AccountStatus, string> = {
      pending: isDark
        ? // 🌙 DARK MODE — subtle amber
          "text-amber-400 bg-amber-500/10 border-amber-500/25"
        : // ☀️ LIGHT MODE — stronger amber
          "text-amber-700 bg-amber-400/40 border-amber-400/50",

      active: isDark
        ? // 🌙 DARK MODE — subtle emerald
          "text-emerald-400 bg-emerald-500/15 border-emerald-500/25"
        : // ☀️ LIGHT MODE — thicker emerald
          "text-emerald-700 bg-emerald-400/40 border-emerald-400/50",
    };

    return variants[status];
  }

  const status = account.status.toLowerCase() as AccountStatus;

  type AccountType =
    | "Savings"
    | "Checking"
    | "USD Wallet"
    | "Business Account"
    | "Investment Wallet"
    | "Euro Wallet"
    | "Loan Account"
    | "Joint Account"
    | "Crypto Wallet"
    | "Tax Refund Account";

  const accountTypeBg: Record<AccountType, string> = {
    Savings: "bg-gradient-to-br from-blue-600 via-blue-500 to-blue-400",

    Checking: "bg-gradient-to-br from-slate-700 via-slate-600 to-slate-500",

    "USD Wallet":
      "bg-gradient-to-br from-emerald-600 via-emerald-500 to-emerald-400",

    "Euro Wallet":
      "bg-gradient-to-br from-indigo-600 via-indigo-500 to-indigo-400",

    "Business Account":
      "bg-gradient-to-br from-purple-700 via-purple-600 to-purple-500",

    "Investment Wallet":
      "bg-gradient-to-br from-amber-600 via-amber-500 to-amber-400",

    "Loan Account": "bg-gradient-to-br from-rose-700 via-rose-600 to-rose-500",

    "Joint Account": "bg-gradient-to-br from-teal-600 via-teal-500 to-teal-400",

    "Crypto Wallet":
      "bg-gradient-to-br from-orange-600 via-orange-500 to-yellow-400",

    "Tax Refund Account":
      "bg-gradient-to-br from-cyan-600 via-cyan-500 to-cyan-400",
  };

  function getFreezeStyles(freeze: boolean, isDark: boolean) {
    if (freeze) {
      // Frozen → Unfreeze action → BLUE (safe)
      return isDark
        ? "text-blue-400 bg-blue-500/10 border-blue-500/25"
        : "text-blue-600 bg-blue-500/30 border-blue-500/40";
    }

    // Active → Freeze action → RED (danger)
    return isDark
      ? "text-red-400 bg-red-500/10 border-red-500/25"
      : "text-red-600 bg-red-500/30 border-red-500/40";
  }

  function getActiveStyles(active: boolean, isDark: boolean) {
    if (active) {
      // Active → positive (emerald)
      return isDark
        ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/25"
        : "text-emerald-600 bg-emerald-500/30 border-emerald-500/25";
    }

    // Inactive → warning (amber)
    return isDark
      ? "text-amber-500 bg-amber-500/10 border-amber-500/25"
      : "text-amber-700 bg-amber-500/30 border-amber-500/25";
  }

  return (
    <main className="card-details-container">
      {/* Header */}
      <header className="card-header flex justify-between items-center">
        <div className="form-head-text flex items-center justify-center gap-[5px] p-0">
          <Image
            src="/bank-4-512.png"
            alt="Bank logo"
            width={35}
            height={35}
            className="card bg-gradient-to-r from-yellow-500 to-orange-600 rounded-[10px] p-[8px]"
          />
          <div className="head-text flex flex-col items-start justify-center gap-0 p-0">
            <h2 className="text-[20px] font-[700] mb-[4px]">Account Details</h2>
            <p className="text-[12px] text-black-700 dark:text-[#94a3b8]">
              Manage your {account.accountType} at {account.bankName}
            </p>
          </div>
        </div>

        <Link
          href="/dashboard/accounts"
          className="back-link inline-flex justify-center items-center gap-[3px] text-[11px] dark:text-[#94a3b8] py-[5px] px-[7px] rounded-[5px] bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 "
        >
          <Image src="/arrow.png" alt="Back arrow" width={10} height={10} />
          Back to Accounts
        </Link>
      </header>

      {/* Status Bar */}
      <div className="card-status-bar flex justify-between items-center bg-black/10 dark:bg-white/5 py-[12px] px-[16px] rounded-[8px] my-[24px] ">
        <span
          className={`status inline-flex justify-center items-center gap-[3px] py-[1px] px-[7px] text-[10px] font-[700] rounded-[10px] h-[23px] ${getAccountStatusStyles(
            status,
            isDark
          )}`}
        >
          {account.status.toLowerCase() === "pending" ? (
            <Image
              src={isDark ? "/time (2).png" : "/time (3).png"}
              alt="Pending status icon"
              width={10}
              height={10}
            />
          ) : (
            <Image
              src={isDark ? "/check (4).png" : "/check (5).png"}
              alt="Active status icon"
              width={10}
              height={10}
            />
          )}
          {account.status}
        </span>

        <div className="card-status-actions flex gap-[8px]">
          <button
            onClick={() => setActive(!active)}
            className={`
        px-[10px] py-[6px]
        rounded-[6px]
        text-[11px]
        cursor-pointer
        flex items-center justify-center gap-[5px]
        border
        ${getActiveStyles(active, isDark)}
      `}
          >
            <Image
              src={active ? "/play-button-arrowhead.png" : "/pause.png"}
              alt={active ? "Activate account icon" : "Deactivate account icon"}
              width={10}
              height={10}
            />
            {active ? "Activate" : "Deactivate"}
          </button>

          <button
            onClick={() => setFreeze(!freeze)}
            className={`
        px-[10px] py-[6px]
        rounded-[6px]
        text-[11px]
        cursor-pointer
        flex items-center justify-center gap-[5px]
        border
        ${getFreezeStyles(freeze, isDark)}
      `}
          >
            <Image
              src={freeze ? "/padlock-unlock (1).png" : "/padlock.png"}
              alt={freeze ? "Unfreeze account icon" : "Freeze account icon"}
              width={10}
              height={10}
            />
            {freeze ? "Unfreeze Account" : "Freeze Account"}
          </button>

          <button className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-black-700 dark:text-[#d1d5db] py-[5px] px-[8px] rounded-[7px] cursor-pointer text-[11px] flex justify-center items-center gap-[5px] ">
            <Image
              src="/transaction.png"
              alt="View transactions icon"
              width={10}
              height={10}
            />
            Transactions
          </button>
        </div>
      </div>

      {/* Account Card */}
      <section className="virtual-card-info bg-black/10 dark:bg-white/5 rounded-[12px] p-[16px] mb-[24px] w-full">
        <h4 className="text-[14px] font-[600] mb-[12px] flex justify-start items-center gap-[5px]">
          <Image
            src="/bank-4-512.png"
            alt="Bank icon"
            className="bg-gradient-to-r from-yellow-500 to-orange-600 p-[4px] rounded-[9px]"
            width={20}
            height={20}
          />
          Linked Account
        </h4>

        <div className="card-body bg-black/10 dark:bg-white/5 rounded-[8px] p-[16px] mb-[12px] transition-all duration-300 ease-in-out flex justify-center items-center h-[200px] overflow-hidden relative">
          <div
            className={`card-name-type-img flex flex-col items-center justify-center gap-[10px] text-white p-[15px] rounded-[10px] w-[300px] h-[150px] absolute ${
              accountTypeBg[account.accountType as AccountType]
            }`}
          >
            <div className="card-step1 w-full flex justify-between items-start">
              <div className="card-step1-left flex flex-col justify-center items-start gap-[2px]">
                <h5 className="text-[12px] leading-none">{account.bankName}</h5>
                <span className="text-[9px] leading-none">
                  {account.nickname}
                </span>
                <Image
                  src="/chip.png"
                  alt="Card chip icon"
                  className="rotate-0 mt-[5px] rounded-[6px]"
                  width={27}
                  height={27}
                />
              </div>
              <div className="card-step1-right flex flex-col items-end justify-center">
                <p className="network text-[13px] font-[700]">
                  {account.currency}
                </p>
              </div>
            </div>

            <div className="card-step2 w-full flex justify-between items-center">
              <span className="text-[12px] leading-none font-[600]">
                {account.maskedNumber}
              </span>
            </div>

            <div className="card-step3 w-full flex justify-between items-center">
              <div className="card-step1-left">
                <p className="text-[9.5px]">Account Holder</p>
                <span className="text-[9.5px] font-[600]">
                  {account.holderName}
                </span>
              </div>
              <div className="card-step1-right flex flex-col items-end justify-center">
                <p className="text-[9.5px]">Last Transaction</p>
                <span className="text-[9.5px]">{account.lastTransaction}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card-actions flex justify-center items-center gap-[10px] flex-wrap mt-[12px]">
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-black-700 dark:text-[#d1d5db] py-[5px] px-[8px] rounded-[7px] cursor-pointer text-[11px] flex justify-center items-center gap-[5px] hover:text-white hover:bg-orange-600 dark:hover:bg-orange-600"
          >
            <Image
              src={
                showBalance
                  ? isDark
                    ? "/hidden.png"
                    : "/hidden (1).png"
                  : isDark
                  ? "/view.png"
                  : "/view (1).png"
              }
              alt={showBalance ? "Hide balance icon" : "Show balance icon"}
              width={10}
              height={10}
            />
            {showBalance ? "Hide Balance" : "Show Balance"}
          </button>

          <button
            onClick={() => navigator.clipboard.writeText(account.maskedNumber)}
            className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-black-700 dark:text-[#d1d5db] py-[5px] px-[8px] rounded-[7px] cursor-pointer text-[11px] flex justify-center items-center gap-[5px] hover:text-white hover:bg-orange-600 dark:hover:bg-orange-600"
          >
            <Image
              src={isDark ? "/copy.png" : "/copy (1).png"}
              alt="Copy account number icon"
              width={10}
              height={10}
            />
            Copy Account Number
          </button>
        </div>
      </section>

      {/* Info Columns */}
      <section className="card-info-columns flex gap-[10px] flex-wrap">
        {/* Account Information */}
        <div className="info-box bg-black/10 dark:bg-white/5 rounded-[8px] p-[10px_10px_25px_10px] flex-1">
          <h4 className="text-[14px] font-[600] mb-[5px] flex justify-start items-center gap-[5px]">
            <Image
              src="/info.png"
              alt="Information icon"
              width={14}
              height={14}
            />
            Account Information
          </h4>

          <div className="info-row flex justify-between items-center p-[12px_0_6px_0] border-b border-black/10 dark:border-white/10 text-[10px]">
            <span className="text-gray-700 dark:text-[#94a3b8] font-[500]">
              Account Type:
            </span>
            <span className="text-gray-800 dark:text-white font-[600]">
              {account.accountType}
            </span>
          </div>
          <div className="info-row flex justify-between items-center p-[12px_0_6px_0] border-b border-black/10 dark:border-white/10 text-[10px]">
            <span className="text-gray-700 dark:text-[#94a3b8] font-[500]">
              Bank:
            </span>
            <span className="text-gray-800 dark:text-white font-[600]">
              {account.bankName}
            </span>
          </div>
          <div className="info-row flex justify-between items-center p-[12px_0_6px_0] border-b border-black/10 dark:border-white/10 text-[10px]">
            <span className="text-gray-700 dark:text-[#94a3b8] font-[500]">
              Currency:
            </span>
            <span className="text-gray-800 dark:text-white font-[600]">
              {account.currency}
            </span>
          </div>
          <div className="info-row flex justify-between items-center p-[12px_0_6px_0] border-b border-black/10 dark:border-white/10 text-[10px]">
            <span className="text-gray-700 dark:text-[#94a3b8] font-[500]">
              Balance:
            </span>
            <span className="text-gray-800 dark:text-white font-[600]">
              {account.currency} {account.balance.toLocaleString()}
            </span>
          </div>
          <div className="info-row flex justify-between items-center p-[12px_0_6px_0] border-b border-black/10 dark:border-white/10 text-[10px]">
            <span className="text-gray-700 dark:text-[#94a3b8] font-[500]">
              Verified:
            </span>
            <span className="text-gray-800 dark:text-white font-[600]">
              {account.verified ? "Yes" : "No"}
            </span>
          </div>
          <div className="info-row flex justify-between items-center p-[12px_0_6px_0] border-b border-black/10 dark:border-white/10 text-[10px]">
            <span className="text-gray-700 dark:text-[#94a3b8] font-[500]">
              Created:
            </span>
            <span className="text-gray-800 dark:text-white font-[600]">
              {account.createdAt}
            </span>
          </div>
        </div>

        {/* Holder Information */}
        <div className="info-box bg-black/10 dark:bg-white/5 rounded-[8px] p-[10px_10px_25px_10px] flex-1">
          <h4 className="text-[14px] font-[600] mb-[5px] flex justify-start items-center gap-[5px]">
            <Image
              src="/info.png"
              alt="Information icon"
              width={14}
              height={14}
            />
            Holder Information
          </h4>

          <div className="info-row flex justify-between items-center p-[12px_0_6px_0] border-b border-black/10 dark:border-white/10 text-[10px]">
            <span className="text-gray-700 dark:text-[#94a3b8] font-[500]">
              Account Holder:
            </span>
            <span className="text-gray-800 dark:text-white font-[600]">
              {account.holderName}
            </span>
          </div>
          <div className="info-row flex justify-between items-center p-[12px_0_6px_0] border-b border-black/10 dark:border-white/10 text-[10px]">
            <span className="text-gray-700 dark:text-[#94a3b8] font-[500]">
              Status:
            </span>
            <span className="text-gray-800 dark:text-white font-[600]">
              {account.status}
            </span>
          </div>
          <div className="info-row flex justify-between items-center p-[12px_0_6px_0] border-b border-black/10 dark:border-white/10 text-[10px]">
            <span className="text-gray-700 dark:text-[#94a3b8] font-[500]">
              Nickname:
            </span>
            <span className="text-gray-800 dark:text-white font-[600]">
              {account.nickname}
            </span>
          </div>
        </div>
      </section>

      {/* Security Card */}
      <div className="security-card bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 backdrop-blur-[4px] rounded-[10px] p-[10px] mt-[10px]">
        <h4 className="text-[12px]">🔒 Bank-Level Security</h4>
        <p className="text-[10px] text-[#94a3b8]">
          All accounts protected with 256‑bit SSL encryption
        </p>
        <ul className="flex justify-start items-center gap-[10px] list-none mt-[10px]">
          <li className="flex justify-center items-center gap-[3px] mb-[4px] text-[10px] font-[500]">
            <Image
              src="/shield (2).png"
              alt="SSL shield icon"
              width={10}
              height={10}
            />
            SSL Encrypted
          </li>
          <li className="flex justify-center items-center gap-[3px] mb-[4px] text-[10px] font-[500]">
            <Image
              src="/database.png"
              alt="Database icon"
              width={10}
              height={10}
            />
            Zero Data Storage
          </li>
          <li className="flex justify-center items-center gap-[3px] mb-[4px] text-[10px] font-[500]">
            <Image
              src="/time-and-date.png"
              alt="Clock icon"
              width={10}
              height={10}
            />
            24/7 Monitoring
          </li>
        </ul>
      </div>
    </main>
  );
}
