"use client";
import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import Image from "next/image";

interface LocalTransferProps {
  // isOpen: boolean;
  onConfirm: () => void;
  isOpen: boolean;
  onClose: () => void;
  processAmount: string;
  email: string;
  bank: string;
  accountNumber: string;
}

export default function LocalTransfer({
  onConfirm,
  isOpen,
  onClose,
  processAmount,
  email,
  bank,
  accountNumber,
}: LocalTransferProps) {
  const [amount, setAmount] = useState(0);
  const quickAmounts = [100, 500, 1000];
  const [progress, setProgress] = useState(0);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [showProcessingModal, setShowProcessingModal] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const openPreviewModal = () => {
    setShowPreviewModal(true);
    setIsClosing(false);
  };

  const closePreviewModal = () => {
    setIsClosing(true);
    setTimeout(() => {
      setShowPreviewModal(false);
      setIsClosing(false);
    }, 300);
  };

  const closeProcessingModal = () => {
    setIsClosing(true);
    setTimeout(() => {
      setShowProcessingModal(false);
      setIsClosing(false);
    }, 300);
  };

  const startProcessing = () => {
    setShowPreviewModal(false);
    setShowProcessingModal(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 200);
  };

  return (
    <main className="local-transfer w-full m-0 p-0 flex flex-col gap-6">
      {/* Header */}
      <div className="form-head-text flex items-center justify-start gap-[5px] p-0">
        <Image
          src="/paper-plane.png"
          alt="Paper plane icon representing local transfer"
          width={35}
          height={35}
          className="card bg-gradient-to-r from-yellow-500 to-orange-600 rounded-[10px] p-2"
        />
        <div className="head-text flex flex-col items-start justify-start gap-[0px] p-0">
          <h2 className="text-[20px] font[700] mb-1">Local Transfer</h2>
          <p className="text-[12px] text-gray-900 dark:text-[#f3f4f6]">
            Send money to any local bank account securely and instantly
          </p>
        </div>
      </div>

      <div className="local-transfer-cont flex flex-col gap-[15px] bg-black/5 dark:bg-white/5 pb-[20px] rounded-[10px]">
        {/* Summary */}
        <div className="transfer-summary-header flex flex-col items-start w-full gap-[10px] bg-gradient-to-br from-[#0a75a7] via-[#02547e] to-[#032a3f] border border-white/10 p-5 rounded-t-[10px]">
          <div className="transfer-head-text flex items-center justify-start gap-[5px] p-0">
            <Image
              src="/paper-plane.png"
              alt="Paper plane icon representing local transfer"
              width={35}
              height={35}
              className="card"
            />
            <div className="transfer-text flex-col items-start gap-0">
              <h3 className="text-[16px] font[700] text-white">
                Local Transfer
              </h3>
              <span className="text-[10px] text-[#94a3b8]">
                Send money instantly
              </span>
            </div>
          </div>

          <div className="transfer-summary grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-[16px] w-full text-white">
            <div className="bg-white/5 border border-white/10 p-[10px] rounded-[10px] text-[10px] transition ease-in-out duration-200 hover:-translate-y-[3px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
              <h4>⚡ Instant</h4>
              <p>Send money instantly</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-[10px] rounded-[10px] text-[10px] transition ease-in-out duration-200 hover:-translate-y-[3px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
              <h4>🔒 Secure</h4>
              <p>Bank-level encryption</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-[10px] rounded-[10px] text-[10px] transition ease-in-out duration-200 hover:-translate-y-[3px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
              <h4>💲 Fee</h4>
              <p className="success">Free</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-[10px] rounded-[10px] text-[10px] transition ease-in-out duration-200 hover:-translate-y-[3px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
              <h4>🏦 Banks</h4>
              <p>All Local</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="transfer-actions flex gap-[10px] flex-wrap px-[20px]">
          <div className="quick-header-ref flex justify-between items-center w-full">
            <h5 className="text-[12px] font-[500]">⚡ Quick Transfer</h5>
            <button className="flex justify-center items-center gap-[5px] bg-black/7 dark:bg-white/5 border border-black/10 dark:border-white/10 py-[5px] px-[8px] rounded-[6px] cursor-pointer text-[#007bff] text-[10px]">
              <Image
                src="/refresh-page-option.png"
                alt="Refresh button icon"
                width={10}
                height={10}
              />
              Refresh
            </button>
          </div>

          <div className="beneficiary-list flex justify-start-items-center gap-[10px] mt-[15px]">
            <div className="add-new-beneficiary">
              <div className="add-button w-[52px] h-[52px] flex items-center justify-center border border-dashed border-black/20 dark:border-white/20 rounded-full">
                <Image
                  src={isDark ? "/plus.png" : "/plus (4).png"}
                  alt="Add new beneficiary"
                  width={12}
                  height={12}
                />
              </div>
              <span className="text-[10px] text-gray-900 dark:text-[#f3f4f6] font-[500]">
                Add New
              </span>
            </div>

            <div className="no-saved-ben flex flex-col justify-center items-center gap-[3px] h-full">
              <Image
                src="/crowd-of-users (1).png"
                alt="Illustration showing no saved beneficiaries"
                width={30}
                height={30}
              />
              <span className="top text-[10px] font-[500] text-gray-900 dark:text-[#f3f4f6]">
                No saved beneficiaries yet
              </span>
              <span className="text-[10px] font-[500] text-gray-900 dark:text-[#f3f4f6]">
                Add one to get started
              </span>
            </div>
          </div>
        </div>

        {/* Balance */}
        <div className="balance-card bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.1)] rounded-[10px] p-[10px] mx-[20px]">
          <div className="img-avail-usd-cur flex justify-start items-center gap-[5px]">
            <Image
              src="/bank-4-512.png"
              alt="Bank icon representing account balance"
              className="p-[8px] bg-gradient-to-r from-yellow-500 to-orange-600 rounded-[10px]"
              width={30}
              height={30}
            />
            <div className="avail-usd-cur">
              <h4 className="text-[11px] font-[500]">Account Balance</h4>
              <p className="muted text-[10px] font-[500] text-[#94a3b8]">
                USD Currency
              </p>
            </div>
          </div>
          <h2 className="text-[18px] font-[700] mt-[8px] text-[#10b981]">
            $268,493.00
          </h2>
          <span className="text-[10px] font-[500] text-[#94a3b8]">
            Available for transfer
          </span>
        </div>

        {/* Transfer Amount */}
        <div className="amount-card bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.1)] rounded-[10px] p-[10px] mx-[20px]">
          <label
            htmlFor="transferAmount"
            className="text-[13px] block text-gray-700 dark:text-[#94a3b8]"
          >
            Transfer Amount
          </label>

          <div className="amount-input flex items-center gap-[6px] mt-[8px]">
            {/* Currency symbol should be hidden from screen readers */}
            <span aria-hidden="true">$</span>

            <input
              id="transferAmount"
              name="transferAmount"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              aria-label="Transfer amount in dollars"
              className="flex-1 bg-transparent border-b border-black/20 dark:border-white/20 text-black dark:text-white text-[18px] p-[4px] outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
            />
          </div>

          <div
            className="quick-amounts flex gap-[8px] mt-[8px]"
            role="group"
            aria-label="Quick amount selection"
          >
            {quickAmounts.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setAmount(amt)}
                aria-label={`Set transfer amount to ${amt} dollars`}
                className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 py-[8px] px-[12px] rounded-[6px] cursor-pointer text-[#94a3b8] text-[11px] transition ease-in-out duration-200 hover:bg-blue-600 hover:text-white hover:scale-105"
              >
                ${amt}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setAmount(268493)}
              aria-label="Set transfer amount to full available balance"
              className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 py-[8px] px-[12px] rounded-[6px] cursor-pointer text-[#94a3b8] text-[11px] transition ease-in-out duration-200 hover:bg-blue-600 hover:text-white hover:scale-105"
            >
              All
            </button>
          </div>
        </div>

        {/* Beneficiary Form */}
        <div className="form-card bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.1)] rounded-[10px] p-[10px] mx-[20px]">
          <h4 className="flex justify-start items-center gap-[5px] text-[12px] font-[600] mb-[5px]">
            <Image
              src="/user.png"
              alt="User icon"
              className="p-[3px] bg-gradient-to-r from-yellow-500 to-orange-600 rounded-[8px]"
              width={14}
              height={14}
            />
            Beneficiary Details
          </h4>
          <div className="form grid grid-cols-2 gap-[10px]">
            <label className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]">
              Account Holder Name
              <input
                id="accountHolderName"
                name="accountHolderName"
                type="text"
                aria-label="Account holder name"
                placeholder="John Doe"
                required
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
            </label>

            <label className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]">
              Account Number
              <input
                id="accountNumber"
                name="accountNumber"
                type="text"
                aria-label="Account number"
                placeholder="Enter account number"
                required
                inputMode="numeric"
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
            </label>

            <label className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]">
              Bank Name
              <input
                id="bankName"
                name="bankName"
                type="text"
                aria-label="Bank name"
                placeholder="Enter bank name"
                required
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
            </label>

            <label className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]">
              Account Type
              <input
                id="accountType"
                name="accountType"
                type="text"
                aria-label="Account type"
                placeholder="Enter account type"
                required
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
            </label>

            <label className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]">
              Routing Number
              <input
                id="routingNumber"
                name="routingNumber"
                type="text"
                aria-label="Routing number"
                placeholder="9-digit routing number"
                pattern="\d{9}"
                required
                inputMode="numeric"
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
            </label>

            <label className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]">
              SWIFT Code
              <input
                id="swiftCode"
                name="swiftCode"
                type="text"
                aria-label="SWIFT/BIC code"
                placeholder="8–11 character bank identifier"
                pattern="[A-Z0-9]{8,11}"
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
            </label>

            <label className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]">
              Description / Memo
              <input
                id="descriptionMemo"
                name="descriptionMemo"
                type="text"
                aria-label="Transaction description or memo"
                placeholder="Optional transaction note"
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
            </label>

            <label className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]">
              Transaction PIN
              <input
                id="transactionPin"
                name="transactionPin"
                type="password"
                aria-label="Transaction PIN"
                required
                minLength={4}
                maxLength={6}
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
              <small
                id="pinHelpText"
                className="text-[10px] text-gray-500 dark:text-gray-400"
              >
                This is your transaction PIN, not your login password
              </small>
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="transfer-buttons flex justify-end items-center gap-[10px] px-[20px]">
          <button
            onClick={openPreviewModal}
            className="primary bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 py-[8px] px-[12px] rounded-[6px] cursor-pointer text-black-700 dark:text-[#94a3b8] text-[11px] transition ease-in-out duration-200 hover:bg-blue-600 hover:text-white hover:scale-105"
          >
            Preview Transfer
          </button>
          <button className="primary bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 py-[8px] px-[12px] rounded-[6px] cursor-pointer text-black-700 dark:text-[#94a3b8] text-[11px] transition ease-in-out duration-200 hover:bg-blue-600 hover:text-white hover:scale-105">
            Save Beneficiary
          </button>
          <button className="secondary primary bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 py-[8px] px-[12px] rounded-[6px] cursor-pointer text-black-700 dark:text-[#94a3b8] text-[11px] transition ease-in-out duration-200 hover:bg-blue-600 hover:text-white hover:scale-105">
            Back to Dashboard
          </button>
        </div>

        {/* Security Info */}
        <div className="security-card bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.1)] rounded-[10px] p-[10px] mx-[20px]">
          <h4 className="text-[12px]">🔒 Bank-Level Security</h4>
          <p className="text-[10px] text-[#94a3b8]">
            All transfers are protected with 256-bit SSL encryption and
            monitored 24/7 for fraud protection.
          </p>
          <ul className="flex justify-start items-center gap-[10px] list-none mt-[10px]">
            <li className="flex justify-center items-center gap-[3px] mb-[4px] text-[10px] font-[500]">
              <Image
                src="/shield (2).png"
                alt="Shield icon representing SSL encryption"
                width={10}
                height={10}
              />
              SSL Encrypted
            </li>
            <li className="flex justify-center items-center gap-[3px] mb-[4px] text-[10px] font-[500]">
              <Image
                src="/database.png"
                alt="Database icon indicating zero data storage"
                width={10}
                height={10}
              />
              Zero Data Storage
            </li>
            <li className="flex justify-center items-center gap-[3px] mb-[4px] text-[10px] font-[500]">
              <Image
                src="/time-and-date.png"
                alt="Clock icon representing 24/7 monitoring"
                width={10}
                height={10}
              />
              24/7 Monitoring
            </li>
          </ul>
        </div>

        {showPreviewModal && (
          <div
            className={`modal-overlay flex items-center justify-center fixed bg-[rgba(15,23,42,0.6)] backdrop-blur-[6px] inset-0 z-50 ${
              isClosing ? "animate-fadeOut" : "animate-fadeIn"
            }`}
            onClick={closePreviewModal}
          >
            <div
              className="modal-container relative bg-[#1e293b] text-[#f3f4f6] rounded-[12px] p-[24px] w-[400px] max-w-[90%] shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <h2 className="modal-title flex justify-center items-center gap-[5px] text-[20px] font-[700] mb-[16px] text-center pb-[10px] border-b-2 border-white/10">
                <Image
                  src="/checked.png"
                  alt="Checked icon"
                  className="bg-gradient-to-r from-yellow-500 to-orange-600 p-[5px] rounded-[7px]"
                  width={22}
                  height={22}
                />
                Confirm Transfer
              </h2>

              {/* Close Button */}
              <button
                className="modal-close absolute top-[12px] right-[12px] bg-transparent border-none text-[18px] text-[#94a3b8] cursor-pointer"
                onClick={closePreviewModal}
                aria-label="Close modal"
              >
                ✕
              </button>

              {/* Transfer Summary */}
              <div className="modal-body bg-white/5 border border-white/10 p-[20px] rounded-[10px]">
                <h4 className="flex justify-start items-center gap-[5px] text-[14px] font-[600] mb-[15px] pb-[8px] border-b border-white/10">
                  <Image
                    src="/invoice (2).png"
                    alt="Invoice icon"
                    width={22}
                    height={22}
                  />
                  Transfer Summary
                </h4>

                <div className="info-row flex justify-between mb-[8px] text-[11px]">
                  <span className="text-[#94a3b8]">Transfer Amount</span>
                  <strong className="text-[#f3f4f6]">$100.00</strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[11px]">
                  <span className="text-[#94a3b8]">Recipient</span>
                  <strong className="text-[#f3f4f6]">user@mail.com</strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[11px]">
                  <span className="text-[#94a3b8]">Account Number</span>
                  <strong className="text-[#f3f4f6]">2236467t54748</strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[11px]">
                  <span className="text-[#94a3b8]">Bank</span>
                  <strong className="text-[#f3f4f6]">Vault Bank</strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[11px]">
                  <span className="text-[#94a3b8]">Account Type</span>
                  <strong className="text-[#f3f4f6]">Online Banking</strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[11px]">
                  <span className="text-[#94a3b8]">Routing Number</span>
                  <strong className="text-[#f3f4f6]">665353684</strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[11px] border-b border-white/10 pb-[10px] mb-[15px]">
                  <span className="text-[#94a3b8]">SWIFT Code</span>
                  <strong className="text-[#f3f4f6]">3448</strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[11px]">
                  <span className="text-[#94a3b8] font-[600]">
                    Total Amount
                  </span>
                  <strong className="blue text-[#007bff]">$100.00</strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[11px]">
                  <span className="text-[#94a3b8]">Remaining Balance</span>
                  <strong className="text-[#f3f4f6]">$268,393.00</strong>
                </div>
              </div>

              {/* Important Notice */}
              <div className="notice flex justify-start items-start gap-[8px] bg-[rgba(202,47,0,0.1)] border-l-2 border-[rgba(251,191,36,1)] rounded-r-[8px] rounded-bl-[8px] p-[12px] my-[16px] text-[13px]">
                <Image
                  src="/warning.png"
                  alt="Warning icon"
                  width={22}
                  height={22}
                />
                <div className="notice-text flex flex-col justify-start items-start">
                  <strong className="block mb-[6px] text-[#ffcd4d]">
                    Important Notice
                  </strong>
                  <p className="text-[#ffcd4d] text-[11px]">
                    Please verify all transfer details carefully before
                    proceeding. Once confirmed, transfers cannot be reversed.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="modal-actions flex justify-end gap-[10px]">
                <button
                  className="secondary py-[8px] px-[14px] rounded-[6px] border-0 cursor-pointer text-[12px] transition-all duration-200 ease-in-out w-full flex justify-center items-center gap-[5px] bg-white/10 text-[#f3f4f6] hover:bg-white/20"
                  onClick={closePreviewModal}
                >
                  Cancel
                </button>
                <button
                  className="primary py-[8px] px-[14px] rounded-[6px] border-0 cursor-pointer text-[12px] transition-all duration-200 ease-in-out w-full flex justify-center items-center gap-[5px] bg-gradient-to-r from-yellow-500 to-orange-600"
                  onClick={startProcessing}
                >
                  <Image
                    src="/checked.png"
                    alt="Confirm icon"
                    className="bg-transparent p-0"
                    width={11}
                    height={11}
                  />
                  Confirm Transfer
                </button>
              </div>
            </div>
          </div>
        )}

        {showProcessingModal && (
          <div
            className="modal-overlay flex items-center justify-center fixed bg-[rgba(15,23,42,0.6)] backdrop-blur-[6px] inset-0 z-100"
            onClick={() => setShowProcessingModal(false)}
          >
            <div
              className="modal-container2 bg-[#1e293b] text-[#f3f4f6] rounded-[12px] p-[24px] w-[400px] max-w-[90%] shadow-[0_8px_24px_rgba(0,0,0,0.4)] animate-fadeInUp"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="modal-title text-[18px] font-[600] mb-[6px]">
                Processing transaction...
              </h2>
              <p className="muted text-[13px] text-[#94a3b8] mb-[16px]">
                Please do not close this window
              </p>

              <div className="progress-bar w-full h-[10px] bg-white/10 rounded-[6px] overflow-hidden mb-[8px]">
                <div
                  className="progress-fill h-full bg-orange-600 transition-width duration 200 ease-in-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="progress-text text-[13px] text-right mb-[16px]">
                {progress}% complete
              </p>

              <div className="modal-body flex flex-col gap-[8px] mb-[16px]">
                <div className="info-row flex justify-between text-[14px]">
                  <span className="text-[#94a3b8]">Amount</span>
                  <strong>${amount}</strong>
                </div>
                <div className="info-row flex justify-between text-[14px]">
                  <span className="text-[#94a3b8]">Recipient</span>
                  <strong>user@mail.com</strong>
                </div>
                <div className="info-row flex justify-between text-[14px]">
                  <span className="text-[#94a3b8]">Bank</span>
                  <strong>Vault Bank</strong>
                </div>
                <div className="info-row flex justify-between text-[14px]">
                  <span className="text-[#94a3b8]">Account Number</span>
                  <strong>2236467t54748</strong>
                </div>
              </div>

              <div className="security flex items-center gap-[8px] text-[13px] text-[#60a5fa] mt-[12px]">
                <Image
                  src="/shield (3).png"
                  alt="Shield"
                  width={12}
                  height={12}
                />
                <p>Secured by bank-level encryption</p>
              </div>
              <div className="modal-actions flex justify-end gap-[10px] mt-[10px]">
                <button
                  className="secondary py-[8px] px-[14px] rounded-[6px] border-0 cursor-pointer text-[12px] transition-all duration-200 ease-in-out w-full flex justify-center items-center gap-[5px] bg-white/10 text-[#f3f4f6] hover:bg-white/20"
                  onClick={closeProcessingModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
