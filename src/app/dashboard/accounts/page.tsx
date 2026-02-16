"use client";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";

export default function AccountsPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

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

  type AccountStatus = "pending" | "active";

  const statusVariants: Record<AccountStatus, string> = {
    pending:
      "text-amber-600 dark:text-amber-500 bg-amber-100/80 dark:bg-amber-500/10 border-amber-300 dark:border-amber-500/25",
    active:
      "text-emerald-600 dark:text-emerald-400 bg-emerald-100/80 dark:bg-emerald-500/20 border-emerald-300 dark:border-emerald-500/25",
  };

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

  return (
    <main>
      {/* Header Section */}
      <div className="vc-header">
        <Link
          href="/user-dashboard/cards/virtual-card-apply"
          className="flex justify-center items-center gap-[5px] float-right text-none bg-gradient-to-r from-yellow-500 to-orange-600 py-[5px] px-[10px] rounded-[8px] text-white font-[500] text-[12px] ml-[5px]"
        >
          + Link Account
        </Link>
        <Link
          href="/user-dashboard/cards/virtual-card-apply"
          className="flex justify-center items-center gap-[5px] float-right text-none bg-gradient-to-r from-yellow-500 to-orange-600 py-[5px] px-[10px] rounded-[8px] text-white font-[500] text-[12px]"
        >
          + New Wallet
        </Link>
        <h2 className="mb-[6px] text-[20px] font-[700]">Accounts</h2>
        <p className="mb-[20px] text-[12px] text-black-700 dark:text-[#cbd5e1]">
          View and manage your linked accounts and wallets
        </p>
        <div className="vc-stats-grid grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[10px]">
          {/* Active Accounts */}
          <div className="img-act-pend-bal flex items-center gap-[10px] bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 backdrop-blur-[4px] rounded-[10px] p-[10px]">
            <Image
              src="/credit-card (5).png"
              alt="Active accounts icon"
              width={32}
              height={32}
              sizes="32px"
              priority
              className="bg-[#007bff] p-[8px] rounded-[10px]"
            />
            <div className="feature flex flex-col gap-[3px]">
              <span className="text-[8px] uppercase tracking-[1px] font-[400] text-black-900">
                Active Accounts
              </span>
              <strong className="text-[13px] font-[600]">9</strong>
            </div>
          </div>

          {/* Pending Applications */}
          <div className="img-act-pend-bal flex items-center gap-[10px] bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 backdrop-blur-[4px] rounded-[10px] p-[10px]">
            <Image
              src="/hourglass.png"
              alt="Pending applications icon"
              width={32}
              height={32}
              sizes="32px"
              className="bg-orange-600 p-[8px] rounded-[10px]"
            />
            <div className="feature flex flex-col gap-[3px]">
              <span className="text-[8px] uppercase tracking-[1px] font-[400] text-black-900">
                Pending Applications
              </span>
              <strong className="text-[13px] font-[600]">7</strong>
            </div>
          </div>

          {/* Total Balance */}
          <div className="img-act-pend-bal flex items-center gap-[10px] bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 backdrop-blur-[4px] rounded-[10px] p-[10px]">
            <Image
              src="/gross.png"
              alt="Total account balance icon"
              width={32}
              height={32}
              sizes="32px"
              className="bg-green-600 p-[8px] rounded-[10px]"
            />
            <div className="feature flex flex-col gap-[3px]">
              <span className="text-[8px] uppercase tracking-[1px] font-[400] text-black-900">
                Total Balance
              </span>
              <strong className="text-[13px] font-[600]">$12,450.00</strong>
            </div>
          </div>
        </div>
      </div>

      <div
        className="vc-feature-section grid grid-cols-[2fr_1fr] gap-[24px] items-center
        bg-[linear-gradient(to_bottom_right,#f97316_0%,#c2410c_60%,#7c2d12_100%)]
        border border-white/20 rounded-[10px]
        shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)]
        mt-[10px]
        dark:bg-gradient-to-br
        dark:from-orange-500
        dark:via-orange-800
        dark:to-orange-950
        dark:border-gray-600/50"
      >
        {/* LEFT: TEXT */}
        <div className="vc-feature-text rounded-[16px] py-[20px] px-[15px]">
          <h3 className="text-white font-[700] mb-[10px]">
            Manage All Your Linked Accounts
          </h3>
          <p className="text-[10px] mb-[10px] text-[#cbd5e1]">
            Connect and manage your bank accounts, wallets, and cards in one
            place. Track balances, monitor activity, and move funds securely
            across accounts.
          </p>

          <div className="vc-features grid grid-cols-4 gap-y-[10px] gap-x-[16px]">
            {/* Secure */}
            <div className="img-feature flex items-center gap-[3px]">
              <Image
                src="/computer-security-shield.png"
                alt="Security shield icon representing bank-level protection"
                width={24}
                height={24}
                sizes="24px"
                className="bg-[rgba(188,229,253,0.2)] p-[6px] rounded-[8px]"
              />
              <div className="feature flex flex-col">
                <span className="text-[9px] text-[#d1d5db] font-semibold">
                  Secure
                </span>
                <span className="text-[9px] text-[#d1d5db]">
                  Bank-level protection
                </span>
              </div>
            </div>

            {/* Multi-Bank */}
            <div className="img-feature flex items-center gap-[3px]">
              <Image
                src="/web.png"
                alt="Globe icon representing multi-bank connectivity"
                width={24}
                height={24}
                sizes="24px"
                className="bg-[rgba(188,229,253,0.2)] p-[6px] rounded-[8px]"
              />
              <div className="feature flex flex-col">
                <span className="text-[9px] text-[#d1d5db] font-semibold">
                  Multi-Bank
                </span>
                <span className="text-[9px] text-[#d1d5db]">
                  Link multiple banks
                </span>
              </div>
            </div>

            {/* Control */}
            <div className="img-feature flex items-center gap-[3px]">
              <Image
                src="/settings.png"
                alt="Settings icon representing account control and limits"
                width={24}
                height={24}
                sizes="24px"
                className="bg-[rgba(188,229,253,0.2)] p-[6px] rounded-[8px]"
              />
              <div className="feature flex flex-col">
                <span className="text-[9px] text-[#d1d5db] font-semibold">
                  Control
                </span>
                <span className="text-[9px] text-[#d1d5db]">
                  Manage access and limits
                </span>
              </div>
            </div>

            {/* Instant */}
            <div className="img-feature flex items-center gap-[3px]">
              <Image
                src="/bolt.png"
                alt="Lightning bolt icon representing instant real-time balance updates"
                width={24}
                height={24}
                sizes="24px"
                className="bg-[rgba(188,229,253,0.2)] p-[6px] rounded-[8px]"
              />
              <div className="feature flex flex-col">
                <span className="text-[9px] text-[#d1d5db] font-semibold">
                  Instant
                </span>
                <span className="text-[9px] text-[#d1d5db]">
                  Real-time balance sync
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: ACCOUNT CARD */}
        <div className="vc-feature-card flex justify-center items-center relative h-full">
          <div
            className="back-card before:content-['']
            before:absolute
            before:top-[19.8%]
            before:left-[29.8%]
            before:w-[135px]
            before:h-[85px]
            before:rounded-[8px]
            before:bg-gradient-to-br
            before:from-orange-950/50
            before:via-orange-900/50
            before:to-transparent
            before:shadow-[0_4px_12px_rgba(0,0,0,0.3)]
            before:backdrop-blur-[4px]
            before:rotate-[7.5deg]
            before:z-0"
          ></div>

          <div
            className="virtual-card flex flex-col justify-between z-[3]
            bg-[linear-gradient(
              to right,
              rgba(249,115,22,1),
              rgba(194,65,12,0.7),
              rgba(124,45,18,0.5)
            )]
            border border-white/20
            shadow-lg
            backdrop-blur-[15px]
            text-white
            w-[135px]
            h-[88px]
            rounded-[8px]
            p-[10px]"
          >
            <div className="card-name-type-img w-full h-full flex flex-col items-start justify-between">
              {/* Top */}
              <div className="card-step1 w-full flex justify-between items-center z-3">
                <div className="card-step1-left">
                  <h4 className="text-[9px] font-[300] leading-none text-[rgba(255,255,255,0.75)]">
                    Linked Account
                  </h4>
                </div>

                <div className="card-step1-right">
                  <Image
                    src="/wi-fi.png"
                    alt="Wireless connection indicator showing linked account status"
                    className="rotate-90"
                    width={13}
                    height={13}
                  />
                </div>
              </div>

              {/* Account Number */}
              <div className="card-step2 w-full flex justify-between items-center z-3">
                <p className="flex items-center gap-[3px]">
                  •••• •••• •••• <span className="text-[9px]">1234</span>
                </p>
              </div>

              {/* Footer */}
              <div className="card-step3 w-full flex justify-between items-center z-3">
                <div className="card-step1-left flex flex-col">
                  <p className="text-[8px] m-0 p-0">AVAILABLE</p>
                  <span className="text-[8px] m-0 p-0">$12,450.00</span>
                </div>

                <div className="card-step1-right">
                  <Image
                    src="/credit-card (5).png"
                    alt="Credit card icon representing the linked account"
                    width={13}
                    height={13}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="vc-cards-grid bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 backdrop-blur-[4px] rounded-[10px] mt-[10px]">
        {/* Header */}
        <div className="cards-new-card flex justify-between items-center w-full py-[10px] px-[15px] border-b border-black/10 dark:border-white/10">
          <h3 className="text-[12px] font-[700]">My Accounts</h3>
          <Link
            href=""
            className="text-[#007bff] flex justify-center items-center gap-[3px] text-[10px] font-[500]"
          >
            + Link Account
          </Link>
        </div>

        {/* Accounts Grid */}
        <div className="cards-grid grid grid-cols-3 gap-[10px] p-[15px]">
          {accounts.map((account, idx) => {
            const status = account.status.toLowerCase() as AccountStatus;

            return (
              <div
                key={idx}
                className="card-grid-container flex flex-col justify-center items-center gap-[5px] p-[10px] bg-[rgba(30,41,59,0.22)] dark:bg-[rgb(13,19,36,0.3)] backdrop-blur-sm border border-white/10 w-full rounded-[10px]"
              >
                {/* Status & Type */}
                <div className="status-tier w-full flex justify-between items-center mb-[8px]">
                  <span
                    className={`status inline-flex justify-center items-center gap-[3px] py-[2px] px-[5px] text-[10px] font-[700] rounded-[999px] ${statusVariants[status]}`}
                  >
                    {account.status.toLowerCase() === "pending" ? (
                      <Image
                        src={isDark ? "/time (2).png" : "/time (3).png"}
                        alt="Pending account status indicator"
                        width={10}
                        height={10}
                      />
                    ) : (
                      <Image
                        src={isDark ? "/check (4).png" : "/check (5).png"}
                        alt="Active account status indicator"
                        width={10}
                        height={10}
                      />
                    )}
                    {account.status}
                  </span>

                  <span className="text-[10px] text-black-900 dark:text-[#94a3b8] font-[500]">
                    {account.accountType}
                  </span>
                </div>

                {/* Account Card */}
                <div className="card-p-info w-full text-white">
                  <div
                    className={`card-name-type-img w-full flex flex-col items-center justify-center gap-[10px] p-[10px] rounded-[10px] ${
                      accountTypeBg[account.accountType as AccountType]
                    }`}
                  >
                    <div className="card-step1 w-full flex justify-between items-start">
                      <div className="card-step1-left">
                        <h5 className="text-[10px] leading-none">
                          {account.bankName}
                        </h5>
                        <span className="text-[9px] leading-none">
                          {account.nickname}
                        </span>

                        <Image
                          src="/chip.png"
                          alt="Bank card chip"
                          width={20}
                          height={20}
                        />
                      </div>

                      <div className="card-step1-right flex flex-col items-end justify-center">
                        <p className="network text-[10px] font-[600]">
                          {account.currency}
                        </p>
                      </div>
                    </div>

                    <div className="card-step2 w-full flex justify-between items-center">
                      <span className="text-[9px] font-[600] leading-none">
                        {account.maskedNumber}
                      </span>
                    </div>

                    <div className="card-step3 w-full flex justify-between items-center">
                      <div className="card-step1-left">
                        <p className="text-[9px] leading-none">
                          Account Holder
                        </p>
                        <span className="text-[9px] font-[600] leading-none">
                          {account.holderName}
                        </span>
                      </div>

                      <div className="card-step1-right">
                        <p className="text-[9px]">Last Activity</p>
                        <span className="text-[9px]">
                          {account.lastTransaction}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Balance Info */}
                <div className="balance-et-limit w-full flex flex-col justify-start items-start gap-[8px] mt-[5px]">
                  <div className="type-card-status flex justify-between items-center w-full">
                    <span className="text-[10px] font-[600] text-gray-800 dark:text-[#94a3b8]">
                      Balance
                    </span>
                    <span className="status-active text-[10px] font-[500]">
                      {account.currency} {account.balance.toLocaleString()}
                    </span>
                  </div>

                  <div className="type-card-status flex justify-between items-center w-full">
                    <span className="text-[10px] font-[600] text-gray-800 dark:text-[#94a3b8]">
                      Verified
                    </span>
                    <span className="status-active text-[10px] font-[500]">
                      {account.verified ? "Yes" : "No"}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="view-dets-trans flex justify-between items-center w-full gap-[5px]">
                  <Link
                    href={`/dashboard/accounts/${account.slug}/account-details`}
                    className="flex-1"
                  >
                    <button className="w-full outline-0 bg-gradient-to-r from-yellow-500 to-orange-600 text-white p-[5px] rounded-[6px] text-[10px] font-[400] cursor-pointer">
                      View Details
                    </button>
                  </Link>

                  <Link
                    href={`/user-dashboard/accounts/${idx}/transactions`}
                    className="flex-1"
                  >
                    <button className="w-full outline-0 bg-black/10 dark:bg-white/5 border border-white/10 text-white p-[5px] rounded-[6px] text-[10px] font-[400] cursor-pointer">
                      Transactions
                    </button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="security-card bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 backdrop-blur-[4px] rounded-[10px] p-[10px] mt-[10px]">
        <h4 className="text-[12px]">🔒 Bank-Level Security</h4>

        <p className="text-[10px] text-[#94a3b8]">
          All accounts protected with 256-bit SSL encryption
        </p>

        <ul
          className="flex justify-start items-center gap-[10px] list-none mt-[10px]"
          aria-label="Security features"
        >
          <li className="flex justify-center items-center gap-[3px] mb-[4px] text-[10px] font-[500]">
            <Image
              src="/shield (2).png"
              alt="SSL encryption enabled"
              width={10}
              height={10}
            />
            <span>SSL Encrypted</span>
          </li>

          <li className="flex justify-center items-center gap-[3px] mb-[4px] text-[10px] font-[500]">
            <Image
              src="/database.png"
              alt="No customer data stored on servers"
              width={10}
              height={10}
            />
            <span>Zero Data Storage</span>
          </li>

          <li className="flex justify-center items-center gap-[3px] mb-[4px] text-[10px] font-[500]">
            <Image
              src="/time-and-date.png"
              alt="Continuous security monitoring"
              width={10}
              height={10}
            />
            <span>24/7 Monitoring</span>
          </li>
        </ul>
      </div>
    </main>
  );
}
