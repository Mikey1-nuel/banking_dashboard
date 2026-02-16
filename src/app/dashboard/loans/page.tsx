"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const loanPackages = [
  {
    name: "Home Loans",
    desc: "Great value options tailored for new homeowners and those looking to restructure.",
    rate: "From 3.25% APR",
    amount: "Up to $1M",
    term: "15–30 years",
    loanImage: "/home.png",
    arrowImage: "/right-arrow.png",
    imgBg: "#E6F0FA",
    btnColor: "#007BFF",
  },
  {
    name: "Auto Loans",
    desc: "Drive the car you’ve always wanted with flexible, affordable options built around you.",
    rate: "From 2.99% APR",
    amount: "Up to $100K",
    term: "3–7 years",
    loanImage: "/car.png",
    arrowImage: "/right-arrow (1).png",
    imgBg: "#EAF7EA",
    btnColor: "#2ECC71",
  },
  {
    name: "Personal Loans",
    desc: "Flexible personal loans for any purpose with quick approval.",
    rate: "From 5.99% APR",
    amount: "Up to $50K",
    term: "2–7 years",
    loanImage: "/businessman.png",
    arrowImage: "/right-arrow (2).png",
    imgBg: "#F3F0FF",
    btnColor: "#3F51B5",
  },
  {
    name: "Business Loans",
    desc: "Grow your business with our flexible commercial lending solutions.",
    rate: "From 4.25% APR",
    amount: "Up to $5M",
    term: "1–25 years",
    loanImage: "/office-building (1).png",
    arrowImage: "/right-arrow (3).png",
    imgBg: "#FFF8E1",
    btnColor: "#F4C542",
  },
  {
    name: "Student Loans",
    desc: "Invest in your education with competitive student loan rates.",
    rate: "From 3.75% APR",
    amount: "Up to $200K",
    term: "5–20 years",
    loanImage: "/graduate.png",
    arrowImage: "/right-arrow (4).png",
    imgBg: "#EFEAFF",
    btnColor: "#6C5CE7",
  },
  {
    name: "Home Equity",
    desc: "Tap into your home's equity for major expenses or investments.",
    rate: "From 4.50% APR",
    amount: "Up to $500K",
    term: "5–30 years",
    loanImage: "/home-equity.png",
    arrowImage: "/right-arrow (5).png",
    imgBg: "#FFF0EB",
    btnColor: "#FF6F61",
  },
];

export default function LoanDashboard() {
  // Example state
  const [userName] = useState("Michael");
  const [loanBalance] = useState(250000);
  const [nextPayment] = useState({ amount: 25000, date: "05 Nov 2025" });
  const [creditScore] = useState(720);

  const [showApplicationModal, setShowApplicationModal] = useState(false);

  // Loan calculator state
  const [calcAmount, setCalcAmount] = useState<string>("");
  const [calcTenure, setCalcTenure] = useState<string>("");
  const [calcRate, setCalcRate] = useState<string>("");
  const [monthlyPayment, setMonthlyPayment] = useState<string>("0.00");
  const [totalInterest, setTotalInterest] = useState<string>("0.00");
  const [totalPayment, setTotalPayment] = useState<string>("0.00");

  const calculateLoan = () => {
    const principal = Number(calcAmount);
    const annualRate = Number(calcRate) / 100;
    const months = Number(calcTenure) * 12;
    const monthlyRate = annualRate / 12;

    const payment =
      (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));

    const total = payment * months;
    const interest = total - principal;

    setMonthlyPayment(payment.toFixed(2));
    setTotalInterest(interest.toFixed(2));
    setTotalPayment(total.toFixed(2));
  };

  // Example active loans
  const activeLoans = [
    {
      id: "L-2456",
      type: "Personal",
      amount: 250000,
      tenure: "12 mo",
      status: "Active",
    },
    {
      id: "L-2499",
      type: "Business",
      amount: 500000,
      tenure: "24 mo",
      status: "Pending",
    },
  ];

  return (
    <main className="loan-dashboard">
      {/* Header / Summary Bar */}
      <div className="summary-bar card border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] mb-[20px] flex justify-between items-start bg-[linear-gradient(to_bottom_right,#0a75a7_0%,#02547e_60%,#032a3f_100%)] p-[10px] rounded-[10px_10px_0_0] w-full relative ">
        <div>
          <h2 className="mb-[10px] text-[20px] text-left ">
            💼 Loans Dashboard
          </h2>
          {/* <p>👤 Welcome, {userName}!</p> */}
          <p className="mt-[4px] text-[14px] ">
            💳 Current Loan Balance:{" "}
            <strong>${loanBalance.toLocaleString()}</strong>
          </p>
          <p className="mt-[4px] text-[14px] ">
            📅 Next Payment:{" "}
            <strong>
              ${nextPayment.amount.toLocaleString()} due on {nextPayment.date}
            </strong>
          </p>
          <p className="mt-[4px] text-[14px] ">
            📈 Credit Score: <strong>{creditScore} (Good)</strong>
          </p>
        </div>
        <div className="summary-actions flex justify-end items-start gap-[10px] ">
          <button
            onClick={() => setShowApplicationModal(true)}
            className="bg-[rgba(188,229,253,0.07)] shadow-[0_4px_12px_rgba(0,0,0,0.3);] rounded-[8px] p-[10px_17px] text-white text-[12px] font-[500] cursor-pointer hover:bg-[rgba(188,229,253,0.1)] hover:translate-y-[-1px] "
          >
            Apply for New Loan
          </button>
        </div>
      </div>

      {/* Loan Packages */}
      <div className="packages card bg-black/10 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] mb-[20px]">
        <h3 className="mt-0 mb-[12px] text-[16px] font-[600]">
          🔹 Available Loan Packages
        </h3>
        <div className="package-grid grid grid-cols-3 gap-[16px]">
          {loanPackages.map((loan) => (
            <div
              key={loan.name}
              className="loan flex flex-col items-start justify-start p-[15px] border border-[rgba(235,236,238,0.2)] bg-[rgba(188,229,253,0.02)] shadow-[0_4px_12px_rgba(0,0,0,0.1)] backdrop-blur-[12px] rounded-[15px]"
            >
              {/* Loan Image */}
              <div className="loan-card-img">
                <Image
                  src={loan.loanImage}
                  alt={`${loan.name} logo`}
                  width={40}
                  height={40}
                  style={{ backgroundColor: loan.imgBg }}
                  className="loan-card-img1 p-[10px] rounded-[10px] backdrop-blur-[12px]"
                />
              </div>

              {/* Loan Content */}
              <div className="loan-card-content flex flex-col justify-start items-start gap-[10px] p-0">
                <h2 className="text1 text-center text-[16px] font-[600]">
                  {loan.name}
                </h2>
                <p className="text2 text-[12px] text-left font-[300] leading-[1.5]">
                  {loan.desc}
                </p>

                {/* Loan Features */}
                <div className="loan-features text-[12px] leading-[1.5] w-full flex items-center justify-between">
                  <span>Interest Rate:</span>
                  <span className="rate-color">
                    <strong>{loan.rate}</strong>
                  </span>
                </div>
                <div className="loan-features text-[12px] leading-[1.5] w-full flex items-center justify-between">
                  <span>Loan Amount:</span>
                  <span>
                    <strong>{loan.amount}</strong>
                  </span>
                </div>
                <div className="loan-features text-[12px] leading-[1.5] w-full flex items-center justify-between">
                  <span>Term:</span>
                  <span>
                    <strong>{loan.term}</strong>
                  </span>
                </div>

                {/* Apply Now Button */}
                <Link
                  href="/pages/signup"
                  className="account-button-1 w-full inline-flex items-center justify-center bg-transparent gap-[8px] mt-[10px] font-[600] text-[12px] border border-black/10 dark:border-[rgba(235,236,238,0.2)] rounded-[8px] p-[8px_14px] cursor-pointer"
                  style={{ color: loan.btnColor }}
                >
                  Apply Now
                  <Image
                    src={loan.arrowImage}
                    alt="Arrow icon indicating next step"
                    width={11}
                    height={11}
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Loan Calculator */}
      <div className="calculator card bg-black/10 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] mb-[20px]">
        <h3 className="mt-0 mb-[12px] text-[16px] font-[600]">
          📊 Loan Calculator
        </h3>
        <p>Estimate your monthly payments with our loan calculator</p>

        <div className="loan-input-and-result bg-[#16222f] rounded-[20px] w-full flex justify-start items-center gap-[20px] mt-[30px] p-[10px]">
          <div className="loan-inputs flex flex-col items-center justify-start gap-[10px] w-1/2">
            <label className="flex flex-col items-start justify-start w-full text-white text-[0.9rem] gap-[10px]">
              Loan Amount
              <input
                id="loanAmount"
                name="loanAmount"
                aria-label="Loan amount"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                required
                value={calcAmount}
                onChange={(e) => setCalcAmount(e.target.value)}
                className="w-full p-[0.9rem_1rem] text-white text-[1rem] border border-[rgba(235,236,238,0.2)] bg-[rgba(188,229,253,0.02)] shadow-[0_4px_12px_rgba(0,0,0,0.1)] backdrop-blur-[12px] rounded-[5px] focus:border-[#007BFF]"
              />
            </label>

            <label className="flex flex-col items-start justify-start w-full text-white text-[0.9rem] gap-[10px]">
              Interest Rate (%)
              <input
                id="interestRate"
                name="interestRate"
                aria-label="Interest rate percentage"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                required
                value={calcRate}
                onChange={(e) => setCalcRate(e.target.value)}
                className="w-full p-[0.9rem_1rem] text-white text-[1rem] border border-[rgba(235,236,238,0.2)] bg-[rgba(188,229,253,0.02)] shadow-[0_4px_12px_rgba(0,0,0,0.1)] backdrop-blur-[12px] rounded-[5px] focus:border-[#007BFF]"
              />
            </label>

            <label className="flex flex-col items-start justify-start w-full text-white text-[0.9rem] gap-[10px]">
              Loan Term (years)
              <input
                id="loanTerm"
                name="loanTerm"
                aria-label="Loan term in years"
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                required
                value={calcTenure}
                onChange={(e) => setCalcTenure(e.target.value)}
                className="w-full p-[0.9rem_1rem] text-white text-[1rem] border border-[rgba(235,236,238,0.2)] bg-[rgba(188,229,253,0.02)] shadow-[0_4px_12px_rgba(0,0,0,0.1)] backdrop-blur-[12px] rounded-[5px] focus:border-[#007BFF]"
              />
            </label>

            <button
              type="button"
              onClick={calculateLoan}
              aria-label="Calculate loan payment"
              className="inline-flex items-center justify-center w-full gap-[8px] p-[1.1rem_1.7rem] rounded-[13px] text-white font-[600] cursor-pointer bg-[#005ec2]"
            >
              Calculate Payment
            </button>
          </div>

          <div className="loan-results bg-[#101925] text-white w-1/2 h-[330px] rounded-[20px] p-[30px] flex flex-col items-start justify-start gap-[10px] ">
            <h3 className="mb-[10px] text-[1.1rem] font-[600]">
              Payment Breakdown
            </h3>
            <div className="result-value  w-full flex justify-between items-center">
              <p className="text-[0.95rem]">Monthly Payment:</p>
              <p className="result-value-color text-[0.95rem] text-[#007bff]">
                <strong>${monthlyPayment}</strong>
              </p>
            </div>
            <div className="result-value  w-full flex justify-between items-center">
              <p className="text-[0.95rem]">Total Interest:</p>
              <p className="result-value-color text-[0.95rem] text-[#007bff]">
                <strong>${totalInterest}</strong>
              </p>
            </div>
            <div className="result-value  w-full flex justify-between items-center">
              <p className="text-[0.95rem]">Total Payment:</p>
              <p className="result-value-color text-[0.95rem] text-[#007bff]">
                <strong>${totalPayment}</strong>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Active Loans */}
      <div className="active-loans card bg-black/10 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] mb-[20px]">
        <h3 className="mt-0 mb-[12px] text-[16px] font-[600]">
          💰 Active Loans
        </h3>
        <table className="w-full text-[12px] border-collapse">
          <thead>
            <tr>
              <th
                scope="col"
                className="bg-[#0A0F1C] text-white border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px]"
              >
                Loan ID
              </th>
              <th
                scope="col"
                className="bg-[#0A0F1C] text-white border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px]"
              >
                Type
              </th>
              <th
                scope="col"
                className="bg-[#0A0F1C] text-white border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px]"
              >
                Amount
              </th>
              <th
                scope="col"
                className="bg-[#0A0F1C] text-white border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px]"
              >
                Tenure
              </th>
              <th
                scope="col"
                className="bg-[#0A0F1C] text-white border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px]"
              >
                Status
              </th>
              <th
                scope="col"
                className="bg-[#0A0F1C] text-white border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px]"
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {activeLoans.map((loan) => (
              <tr key={loan.id}>
                <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                  {loan.id}
                </td>
                <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                  {loan.type}
                </td>
                <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                  ${loan.amount.toLocaleString()}
                </td>
                <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                  {loan.tenure}
                </td>
                <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                  {loan.status}
                </td>
                <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                  {loan.status === "Active" ? (
                    <button className="p-[6px_10px] text-[12px] border border-black/10 dark:border-white/10 rounded-[8px] bg-[rgba(188,229,253,0.07)]">
                      Repay
                    </button>
                  ) : (
                    <button>View</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Notifications */}
      <div className="notifications card bg-black/10 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] mb-[20px]">
        <h3 className="mt-0 mb-[12px] text-[16px] font-[600]">
          💬 Notifications
        </h3>
        <ul>
          <li className="mb-[6px] text-[12px] text-[#10b981]">
            ✅ Repayment of $25,000 successful on 24 Oct 2025
          </li>
          <li className="mb-[6px] text-[12px] text-[#f59e0b]">
            ⚠️ Loan L-2499 awaiting approval
          </li>
        </ul>
      </div>

      {/* Support & FAQs */}
      <div className="support card bg-black/10 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] mb-[20px]">
        <h3 className="mt-0 mb-[12px] text-[16px] font-[600]">
          ❓ Support & FAQs
        </h3>
        <p className="my-[6px] text-[12px] dark:text-[#cbd5e1]">
          What happens if I miss a payment?
        </p>
        <p className="my-[6px] text-[12px] dark:text-[#cbd5e1]">
          Can I repay early?
        </p>
      </div>

      {/* Compliance */}
      <div className="compliance card bg-black/10 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] mb-[20px]">
        <h3 className="mt-0 mb-[12px] text-[16px] font-[600]">
          ⚖️ Compliance & Disclaimer
        </h3>
        <p className="my-[6px] text-[12px] dark:text-[#cbd5e1]">
          Interest rates are subject to CBN regulations. Late repayment may
          affect credit score.
        </p>
      </div>

      {/* Loan Application Modal */}
      {showApplicationModal && (
        <div
          className="modal-overlay  flex items-center justify-center fixed bg-[rgba(15,23,42,0.6)] backdrop-blur-[6px] inset-0 z-100"
          onClick={() => setShowApplicationModal(false)}
        >
          <div
            className="modal-container bg-[#1e293b] text-[#f3f4f6] rounded-[12px] p-[24px] w-[400px] max-w-[90%] shadow-[0_8px_24px_rgba(0,0,0,0.4)] animate-fadeInUp"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="mb-[12px] text-[16px] text-center font-[600]">
              Apply for Loan
            </h3>
            <form aria-label="Loan application form">
              <label className="flex flex-col mb-[10px] text-[12px] text-[#94a3b8]">
                Loan Type
                <select
                  id="loanType"
                  name="loanType"
                  aria-label="Loan type"
                  required
                  className="mt-[4px] p-[8px] rounded-[6px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/30 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
                >
                  <option className="bg-[#16222f]" value="personal">
                    Personal
                  </option>
                  <option className="bg-[#16222f]" value="business">
                    Business
                  </option>
                </select>
              </label>

              <label className="flex flex-col mb-[10px] text-[12px] text-[#94a3b8]">
                Amount
                <input
                  id="loanAmount"
                  name="loanAmount"
                  aria-label="Loan amount"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  required
                  className="mt-[4px] p-[8px] rounded-[6px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/30 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
                />
              </label>

              <label className="flex flex-col mb-[10px] text-[12px] text-[#94a3b8]">
                Purpose
                <input
                  id="loanPurpose"
                  name="loanPurpose"
                  aria-label="Loan purpose"
                  type="text"
                  required
                  className="mt-[4px] p-[8px] rounded-[6px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/30 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
                />
              </label>

              <label className="flex flex-col mb-[10px] text-[12px] text-[#94a3b8]">
                Tenure (months)
                <input
                  id="loanTenure"
                  name="loanTenure"
                  aria-label="Loan tenure in months"
                  type="number"
                  inputMode="numeric"
                  min="1"
                  step="1"
                  required
                  className="mt-[4px] p-[8px] rounded-[6px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/30 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
                />
              </label>

              <label className="flex flex-col mb-[10px] text-[12px] text-[#94a3b8]">
                Monthly Income
                <input
                  id="income"
                  name="income"
                  aria-label="Monthly income"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  required
                  className="mt-[4px] p-[8px] rounded-[6px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/30 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
                />
              </label>

              <label className="flex flex-col mb-[10px] text-[12px] text-[#94a3b8]">
                Collateral
                <input
                  id="collateral"
                  name="collateral"
                  aria-label="Collateral details"
                  type="text"
                  className="mt-[4px] p-[8px] rounded-[6px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/30 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
                />
              </label>

              <label className="flex flex-col mb-[10px] text-[12px] text-[#94a3b8]">
                ID Upload
                <input
                  id="idUpload"
                  name="idUpload"
                  aria-label="Upload identification document"
                  type="file"
                  accept=".jpg,.png,.pdf"
                  required
                  className="mt-[4px] p-[8px] rounded-[6px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/30 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
                />
              </label>

              <div className="modal-actions flex justify-end gap-[10px] mt-[16px]">
                <button
                  type="button"
                  aria-label="Cancel loan application"
                  onClick={() => setShowApplicationModal(false)}
                  className="py-[8px] px-[14px] rounded-[6px] border-0 cursor-pointer text-[12px] transition-all duration-200 ease-in-out w-full flex justify-center items-center gap-[5px] bg-white/10 text-[#f3f4f6] hover:bg-white/20"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  aria-label="Submit loan application"
                  className="primary py-[8px] px-[14px] rounded-[6px] border-0 cursor-pointer text-[12px] transition-all duration-200 ease-in-out w-full flex justify-center items-center gap-[5px] bg-gradient-to-r from-yellow-500 to-orange-600"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
