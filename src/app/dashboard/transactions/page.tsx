"use client";
import React, { useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";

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
    status: "Successful",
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
    status: "Successful",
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
    status: "Successful",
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

export default function Transactions() {
  const [page, setPage] = useState(1);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const openFilterModal = () => {
    setShowFilterModal(true);
    setIsClosing(false);
  };

  const closeFilterModal = () => {
    setIsClosing(true);
    // wait for animation to finish before unmounting
    setTimeout(() => {
      setShowFilterModal(false);
      setIsClosing(false);
    }, 300); // match your CSS animation duration
  };

  const openExportModal = () => {
    setShowExportModal(true);
    setIsClosing(false);
  };

  const closeExportModal = () => {
    setIsClosing(true);
    // wait for animation to finish before unmounting
    setTimeout(() => {
      setShowExportModal(false);
      setIsClosing(false);
    }, 300); // match your CSS animation duration
  };

  const pageSize = 15;
  const paginated = transactions.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(transactions.length / pageSize);

  // Dummy export handler
  const handleExport = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setShowExportModal(false);
      alert("Export complete (dummy simulation).");
    }, 2000);
  };

  const { theme } = useTheme();
  const isDark = theme === "dark";
  type TransactionStatus = "pending" | "successful" | "failed";
  function getTransactionStatusStyles(
    status: TransactionStatus,
    isDark: boolean
  ): string {
    switch (status) {
      case "pending":
        return isDark ? "text-amber-400" : "text-amber-600";

      case "successful":
        return isDark ? "text-emerald-400" : "text-emerald-600";

      case "failed":
        return isDark ? "text-red-400" : "text-red-600";

      default:
        return "";
    }
  }

  return (
    <div className="transactions-container">
      <div className="transactions-header flex justify-between items-center">
        <h2 className="text-[17px] font-[700]">Transactions</h2>
        <div className="actions flex justify-end items-center">
          <button
            onClick={openFilterModal}
            className="flex items-center justify-center gap-[4px] cursor-pointer ml-[10px] text-[11px] p-[6px_12px] rounded-[10px] bg-gradient-to-r from-yellow-500 to-orange-600 text-white transition hover:brightness-110"
            aria-label="Open filter options"
          >
            <Image src="/filter.png" alt="Filter icon" width={11} height={11} />
            Filter
          </button>

          <button
            onClick={openExportModal}
            className="flex items-center justify-center gap-[4px] cursor-pointer ml-[10px] text-[11px] p-[6px_12px] rounded-[10px] bg-gradient-to-r from-yellow-500 to-orange-600 text-white transition hover:brightness-110"
            aria-label="Export data"
          >
            <Image src="/export.png" alt="Export icon" width={11} height={11} />
            Export
          </button>
        </div>
      </div>

      <div className="table-wrapper overflow-x-auto">
        <table className="transactions-table w-full border-collapse mt-[15px]">
          <thead>
            <tr>
              <th
                scope="col"
                aria-label="Select row"
                className="bg-[#0A0F1C] text-white border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px]"
              ></th>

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
                Type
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
                Recipient
              </th>

              <th
                scope="col"
                className="bg-[#0A0F1C] text-white border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px]"
              >
                Description
              </th>

              <th
                scope="col"
                className="bg-[#0A0F1C] text-white border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px]"
              >
                Date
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
            {paginated.map((t) => {
              const status = t.status.toLowerCase() as TransactionStatus;
              return (
                <tr key={t.id}>
                  {/* Credit / Debit icon */}
                  <td className="border-b border-[#ddd] dark:border-[#333] text-center align-middle h-[30px]">
                    <div
                      className={`w-7 h-7 mx-auto flex items-center justify-center rounded-full ${
                        t.type === "credit"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {t.type === "credit" ? (
                        <FaArrowUp size={12} />
                      ) : (
                        <FaArrowDown size={12} />
                      )}
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                    $
                    {t.amount.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                    })}
                  </td>

                  {/* Transaction type */}
                  <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                    <span
                      className={
                        t.type === "credit"
                          ? "credit bg-[rgba(5,176,0,0.12)] text-[#05b000] py-[2px] w-[55px] rounded-[8px] flex items-center justify-center gap-[3px] "
                          : "debit bg-[rgba(216,0,0,0.12)] text-[#d80000] py-[2px] w-[55px] rounded-[8px] flex items-center justify-center gap-[3px] "
                      }
                    >
                      <span
                        className={
                          t.type === "credit"
                            ? "dot w-[5px] h-[5px] bg-[#05b000] rounded-full inline-block "
                            : "dot w-[5px] h-[5px] bg-[#d80000] rounded-full inline-block "
                        }
                      />
                      {t.transactionType}
                    </span>
                  </td>

                  {/* Status */}
                  <td
                    className={`status border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px] ${getTransactionStatusStyles(
                      t.status.toLowerCase() as TransactionStatus,
                      isDark
                    )}`}
                  >
                    {t.status}
                  </td>

                  {/* Recipient / Source */}
                  <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                    {t.name}
                  </td>

                  {/* Description */}
                  <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                    {t.title}
                  </td>

                  {/* Date & Time */}
                  <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                    {t.date}
                    <br />
                    <span className="time">{t.time}</span>
                  </td>

                  {/* Action */}
                  <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                    <Link
                      href={`/receipt/${t.id}`}
                      className="text-[12px] font-[500] bg-orange-300 text-orange-600 p-[2px_8px] rounded-[8px] inline-flex items-center justify-center gap-[5px] "
                    >
                      <Image
                        src="/invoice (3).png"
                        alt="Recipt invoice icon"
                        width={10}
                        height={10}
                      />
                      Receipt
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="pagination mt-[15px] flex justify-center items-center gap-[10px] ">
        <button
          className="p-[7px_10px] text-[12px] text-gray-800 dark:text-white bg-[rgba(15,23,42,0.09)] dark:bg-[rgba(188,229,253,0.03)] border border-[rgba(19,25,42,0.2)] dark:border-[rgba(235,236,238,0.08)] backdrop-blur-[22px] rounded-[8px] cursor-pointer "
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>
        <span className="text-[12px]">
          Page {page} of {totalPages}
        </span>
        <button
          className="p-[7px_10px] text-[12px] text-gray-800 dark:text-white bg-[rgba(15,23,42,0.09)] dark:bg-[rgba(188,229,253,0.03)] border border-[rgba(19,25,42,0.2)] dark:border-[rgba(235,236,238,0.08)] backdrop-blur-[22px] rounded-[8px] cursor-pointer "
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>

      {/* Filter Modal */}
      {showFilterModal && (
        <div
          className="modal-overlay bg-[rgba(0,0,0,0.2)] backdrop-blur-[4px] fixed top-0 left-0 w-[100vw] h-full flex justify-center items-center z-999"
          onClick={closeFilterModal}
        >
          <div
            className={`modal relative bg-[#0d1324] border border-[rgba(235,236,238,0.2)] p-[15px] rounded-[10px] w-[90%] max-w-[320px] text-center text-[#333] ${
              isClosing ? "animate-fadeOut" : "animate-fadeIn"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn absolute top-[10px] right-[10px] text-[18px] cursor-pointer text-white"
              onClick={closeFilterModal}
            >
              ✕
            </button>
            <Image
              src="/filter (1).png"
              alt="Filter icon"
              className="mx-auto bg-gradient-to-r from-yellow-500 to-orange-600 p-[10px] rounded-[10px] mb-[8px] "
              width={43}
              height={43}
            />
            <h3 className="text-[14px] text-white mb-[5px] ">
              Filter Transactions
            </h3>
            <p className="text-[12px] text-[#949494] mb-[30px] ">
              Customize your transaction view
            </p>

            <div className="date-range flex flex-col items-start justify-start mb-[10px]">
              <label
                htmlFor="dateFrom"
                className="text-[12px] font-[500] text-white mb-[5px]"
              >
                Date Range
              </label>
              <div className="range-from-to w-full flex justify-center items-center gap-[10px]">
                <label
                  htmlFor="dateFrom"
                  className="flex flex-col items-start w-full text-[10px] font-[500] text-[#949494] mb-[3px]"
                >
                  From
                  <input
                    id="dateFrom"
                    type="date"
                    className="w-full border border-[hsl(0,0%,100%)] p-[10px_5px] rounded-[8px] text-white text-[11px] placeholder-[#949494] bg-transparent"
                  />
                </label>

                <label
                  htmlFor="dateTo"
                  className="flex flex-col items-start w-full text-[10px] font-[500] text-[#949494] mb-[3px]"
                >
                  To
                  <input
                    id="dateTo"
                    type="date"
                    className="w-full border border-[hsl(0,0%,100%)] p-[10px_5px] rounded-[8px] text-white text-[11px] placeholder-[#949494] bg-transparent"
                  />
                </label>
              </div>
            </div>

            <div className="select-status flex flex-col items-start justify-start mb-[10px]">
              <label
                htmlFor="statusSelect"
                className="mb-[3px] text-[12px] font-[500] text-white"
              >
                Status
              </label>
              <select
                id="statusSelect"
                className="w-full border border-[hsl(0,0%,100%)] p-[10px_5px] rounded-[8px] text-white text-[11px] bg-transparent"
                defaultValue=""
              >
                <option
                  value=""
                  disabled
                  className="text-white bg-[#0a0f1c] placeholder-[#949494]"
                >
                  Select status
                </option>
                <option value="successful" className="text-white bg-[#0a0f1c]">
                  Successful
                </option>
                <option value="pending" className="text-white bg-[#0a0f1c]">
                  Pending
                </option>
                <option value="processed" className="text-white bg-[#0a0f1c]">
                  Processed
                </option>
              </select>
            </div>

            <div className="sort-by flex flex-col items-start justify-start mb-[10px]">
              <label
                htmlFor="sortSelect"
                className="mb-[3px] text-[12px] font-[500] text-white"
              >
                Sort by
              </label>
              <select
                id="sortSelect"
                className="w-full border border-[hsl(0,0%,100%)] p-[10px_5px] rounded-[8px] text-white text-[11px] bg-transparent"
                defaultValue="desc"
              >
                <option value="desc" className="text-white bg-[#0a0f1c]">
                  Newest first (DESC)
                </option>
                <option value="asc" className="text-white bg-[#0a0f1c]">
                  Oldest first (ASC)
                </option>
              </select>
            </div>

            <div className="per-page flex flex-col items-start justify-start mb-[10px]">
              <label
                htmlFor="perPageInput"
                className="mb-[3px] text-[12px] font-[500] text-white"
              >
                Per page
              </label>
              <input
                id="perPageInput"
                type="number"
                defaultValue={15}
                min={1}
                className="w-full border border-[hsl(0,0%,100%)] p-[10px_5px] rounded-[8px] text-white text-[11px] bg-transparent"
              />
            </div>

            <div className="modal-actions mt-[20px flex justify-end items-center gap-[10px] ">
              <button
                onClick={() => setShowFilterModal(false)}
                className="p-[7px_10px] text-[12px] text-white bg-[rgba(188,229,253,0.03)] border border-[rgba(235,236,238,0.08)] backdrop-blur-[22px] rounded-[8px] cursor-pointer "
              >
                Cancel
              </button>
              <button
                onClick={() => setShowFilterModal(false)}
                className="p-[7px_10px] text-[12px] text-white bg-gradient-to-r from-yellow-500 to-orange-600 border border-none backdrop-blur-[22px] rounded-[8px] cursor-pointer shadow-[0_1px_12px_rgba(240,116,0,0.3)] "
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export Modal */}
      {showExportModal && (
        <div
          className="modal-overlay bg-[rgba(0,0,0,0.2)] backdrop-blur-[4px] fixed inset-0 flex justify-center items-center z-[999]"
          onClick={closeExportModal}
        >
          <div
            className={`relative bg-[#0d1324] border border-[rgba(235,236,238,0.2)] p-[15px] rounded-[10px] w-[90%] max-w-[320px] text-center ${
              isClosing ? "animate-fadeOut" : "animate-fadeIn"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              className="absolute top-[10px] right-[10px] text-[18px] cursor-pointer text-white"
              onClick={closeExportModal}
            >
              ✕
            </button>

            {/* Centered image */}
            <Image
              src="/export (1).png"
              alt="Export icon"
              width={43}
              height={43}
              className="mx-auto bg-gradient-to-r from-yellow-500 to-orange-600 p-[10px] rounded-[10px] mb-[8px]"
            />

            <h3 className="text-[14px] text-white mb-[5px]">
              Export Transactions
            </h3>

            <p className="text-[12px] text-[#949494] mb-[30px]">
              Download or receive your transaction data
            </p>

            <form
              onSubmit={handleExport}
              className="flex flex-col gap-[1rem] w-full"
            >
              {/* File Format */}
              <div className="file-format flex flex-col items-start justify-start mb-[10px]">
                <label
                  htmlFor="fileFormat"
                  className="mb-[3px] text-[12px] font-[500] text-white"
                >
                  File Format
                </label>
                <select
                  id="fileFormat"
                  className="w-full border border-[hsl(0,0%,100%)] p-[10px_5px] rounded-[8px] text-white text-[11px] bg-transparent"
                  required
                  defaultValue=""
                >
                  <option
                    value=""
                    disabled
                    className="text-white bg-[#0a0f1c] placeholder-[#949494]"
                  >
                    Select format
                  </option>
                  <option value="pdf" className="text-white bg-[#0a0f1c]">
                    PDF
                  </option>
                  <option value="jpeg" className="text-white bg-[#0a0f1c]">
                    JPEG
                  </option>
                </select>
              </div>

              {/* Export As */}
              <div className="export-as flex flex-col items-start justify-start mb-[10px]">
                <label
                  htmlFor="exportAs"
                  className="mb-[3px] text-[12px] font-[500] text-white"
                >
                  Export as
                </label>
                <select
                  id="exportAs"
                  className="w-full border border-[hsl(0,0%,100%)] p-[10px_5px] rounded-[8px] text-white text-[11px] bg-transparent"
                  required
                  defaultValue=""
                >
                  <option
                    value=""
                    disabled
                    className="text-white bg-[#0a0f1c] placeholder-[#949494]"
                  >
                    Select method
                  </option>
                  <option value="download" className="text-white bg-[#0a0f1c]">
                    Download file
                  </option>
                  <option value="email" className="text-white bg-[#0a0f1c]">
                    Send to email
                  </option>
                </select>
              </div>

              {/* Statement Style */}
              <div className="statement-style flex flex-col items-start justify-start mb-[10px]">
                <label
                  htmlFor="statementStyle"
                  className="mb-[3px] text-[12px] font-[500] text-white"
                >
                  Statement Style
                </label>
                <select
                  id="statementStyle"
                  className="w-full border border-[hsl(0,0%,100%)] p-[10px_5px] rounded-[8px] text-white text-[11px] bg-transparent"
                  required
                  defaultValue=""
                >
                  <option
                    value=""
                    disabled
                    className="text-white bg-[#0a0f1c] placeholder-[#949494]"
                  >
                    Select style
                  </option>
                  <option value="modern" className="text-white bg-[#0a0f1c]">
                    Modern
                  </option>
                  <option value="classic" className="text-white bg-[#0a0f1c]">
                    Classic
                  </option>
                </select>
              </div>

              {/* Buttons */}
              <div className="modal-actions mt-[20px] flex justify-end items-center gap-[10px]">
                <button
                  type="button"
                  className="p-[7px_10px] text-[12px] text-white bg-[rgba(188,229,253,0.03)] border border-[rgba(235,236,238,0.08)] backdrop-blur-[22px] rounded-[8px] cursor-pointer"
                  onClick={() => setShowExportModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="p-[7px_10px] text-[12px] text-white bg-gradient-to-r from-yellow-500 to-orange-600 rounded-[8px] cursor-pointer shadow-[0_1px_12px_rgba(240,116,0,0.3)] disabled:opacity-50"
                  disabled={processing}
                >
                  {processing ? "Processing..." : "Export"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
