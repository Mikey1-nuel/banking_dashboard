"use client";
import React, { useState, useEffect } from "react";
import { useMemo } from "react";
import { useTheme } from "next-themes";
import Image from "next/image";

type Country = {
  code: string;
  name: string;
  currency: string;
  swiftExample?: string;
  ibanExample?: string;
};

const COUNTRIES: Country[] = [
  {
    code: "GB",
    name: "United Kingdom",
    currency: "GBP",
    swiftExample: "MIDLGB22",
    ibanExample: "GB29 NWBK 6016 1331 9268 19",
  },
  {
    code: "DE",
    name: "Germany",
    currency: "EUR",
    swiftExample: "DEUTDEFF",
    ibanExample: "DE89 3704 0044 0532 0130 00",
  },
  { code: "CA", name: "Canada", currency: "CAD", swiftExample: "BOFMCAM2" },
  { code: "NG", name: "Nigeria", currency: "NGN", swiftExample: "GTBINGLA" },
];

const RECIPIENT_CURRENCIES = ["GBP", "EUR", "CAD", "NGN"];
const SENDER_CURRENCIES = ["USD", "EUR", "GBP"];

export default function InternationalTransfer() {
  // Amount and currency
  const [amount, setAmount] = useState<number>(0);
  const [senderCurrency, setSenderCurrency] = useState<string>("USD");
  const [recipientCountryCode, setRecipientCountryCode] =
    useState<string>("GB");
  const [recipientCurrency, setRecipientCurrency] = useState<string>("GBP");

  // Beneficiary details
  const [recipientName, setRecipientName] = useState<string>("");
  const [recipientEmail, setRecipientEmail] = useState<string>("");
  const [bankName, setBankName] = useState<string>("");
  const [ibanOrAccount, setIbanOrAccount] = useState<string>("");
  const [swiftBic, setSwiftBic] = useState<string>("");
  const [memo, setMemo] = useState<string>("");
  const [pin, setPin] = useState<string>("");

  // UI state
  const [showPreviewModal, setShowPreviewModal] = useState<boolean>(false);
  const [showProcessingModal, setShowProcessingModal] =
    useState<boolean>(false);
  const [isClosing, setIsClosing] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);

  const quickAmounts = [100, 500, 1000];

  // Example exchange rates (mock)
  const exchangeRates: Record<string, Record<string, number>> = {
    USD: { GBP: 0.82, EUR: 0.93, CAD: 1.35, NGN: 1500 },
    EUR: { GBP: 0.88, USD: 1.07, CAD: 1.45, NGN: 1600 },
    GBP: { USD: 1.22, EUR: 1.14, CAD: 1.7, NGN: 1700 },
  };

  const fee = useMemo(() => 15, []);
  const recipientCountry = useMemo(
    () =>
      COUNTRIES.find((c) => c.code === recipientCountryCode) || COUNTRIES[0],
    [recipientCountryCode]
  );

  const rate = useMemo(() => {
    const r = exchangeRates[senderCurrency]?.[recipientCurrency];
    return r || 1;
  }, [senderCurrency, recipientCurrency]);

  const recipientGets = useMemo(() => {
    if (!amount || !rate) return 0;
    return amount * rate;
  }, [amount, rate]);

  const totalDebit = useMemo(() => {
    if (!amount) return 0;
    return amount + fee;
  }, [amount, fee]);

  const openPreviewModal = () => {
    setShowPreviewModal(true);
    setIsClosing(false);
  };

  const closePreviewModal = () => {
    setIsClosing(true);
    setTimeout(() => {
      setShowPreviewModal(false);
      setIsClosing(false);
    }, 300); // match CSS animation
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

  useEffect(() => {
    if (progress === 100) {
      // Optionally auto-close or show success toast/modal here
      // setTimeout(() => setShowProcessingModal(false), 800);
    }
  }, [progress]);

  useEffect(() => {
    // Sync recipient currency with selected country by default
    if (recipientCountry?.currency) {
      setRecipientCurrency(recipientCountry.currency);
    }
  }, [recipientCountryCode]);

  return (
    <main className="local-transfer w-full m-0 p-0 flex flex-col gap-6">
      {/* Header */}
      <div className="form-head-text flex items-center justify-start gap-[5px] p-0">
        <Image
          src="/web.png"
          alt="International Transfer icon"
          width={35}
          height={35}
          className="card bg-gradient-to-r from-yellow-500 to-orange-600 rounded-[10px] p-2"
        />
        <div className="head-text flex flex-col items-start justify-start gap-[0px] p-0">
          <h2 className="text-[20px] font-[700] mb-1">
            International Transfer
          </h2>
          <p className="text-[12px] text-gray-900 dark:text-[#f3f4f6]">
            Send money abroad securely with bank-level encryption
          </p>
        </div>
      </div>

      <div className="local-transfer-cont flex flex-col gap-[15px] bg-black/5 dark:bg-white/5 pb-[20px] rounded-[10px]">
        {/* Summary */}
        <div className="transfer-summary-header flex flex-col items-start w-full gap-[10px] bg-gradient-to-br from-[#0a75a7] via-[#02547e] to-[#032a3f] border border-white/10 p-5 rounded-t-[10px]">
          <div className="transfer-head-text flex items-center justify-start gap-[5px] p-0">
            <Image
              src="/web.png"
              alt="International Transfer icon"
              width={35}
              height={35}
              className="card bg-gradient-to-r from-yellow-500 to-orange-600 rounded-[10px] p-2"
            />
            <div className="transfer-text flex-col items-start gap-0">
              <h3 className="text-[16px] font-[700] text-white">
                International Transfer
              </h3>
              <span className="text-[10px] text-[#94a3b8]">
                Cross-border payments with swift delivery
              </span>
            </div>
          </div>
          <div className="transfer-summary grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-[16px] w-full text-white">
            <div
              className="bg-white/5 border border-white/10 p-[10px] rounded-[10px] text-[10px] 
            transition ease-in-out duration-200 
            hover:-translate-y-[3px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
            >
              <h4>🌎 Global</h4>
              <p>Send worldwide</p>
            </div>
            <div
              className="bg-white/5 border border-white/10 p-[10px] rounded-[10px] text-[10px] 
            transition ease-in-out duration-200 
            hover:-translate-y-[3px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
            >
              <h4>🔒 Secure</h4>
              <p>Bank-level encryption</p>
            </div>
            <div
              className="bg-white/5 border border-white/10 p-[10px] rounded-[10px] text-[10px] 
            transition ease-in-out duration-200 
            hover:-translate-y-[3px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
            >
              <h4>💱 FX</h4>
              <p className="success">Transparent rates</p>
            </div>
            <div
              className="bg-white/5 border border-white/10 p-[10px] rounded-[10px] text-[10px] 
            transition ease-in-out duration-200 
            hover:-translate-y-[3px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
            >
              <h4>⏱ ETA</h4>
              <p>1–3 business days</p>
            </div>
          </div>
        </div>

        {/* Balance */}
        <div className="balance-card bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.1)] rounded-[10px] p-[10px] mx-[20px]">
          <div className="img-avail-usd-cur flex justify-start items-center gap-[5px]">
            <Image
              src="/bank-4-512.png"
              alt="Bank logo"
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
          <fieldset className="w-full flex items-center gap-[6px]">
            <legend className="text-[13px] block text-gray-700 dark:text-[#94a3b8]">
              Transfer Amount
            </legend>

            <div className="amount-input flex items-center gap-[6px] mt-[8px] w-full">
              {/* Currency */}
              <label htmlFor="sender-currency" className="sr-only">
                Sender currency
              </label>
              <select
                id="sender-currency"
                value={senderCurrency}
                onChange={(e) => setSenderCurrency(e.target.value)}
                className="currency-select mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)] text-[12px]"
              >
                {SENDER_CURRENCIES.map((cur) => (
                  <option
                    key={cur}
                    value={cur}
                    className="bg-gray-900 text-white"
                  >
                    {cur}
                  </option>
                ))}
              </select>

              {/* Amount */}
              <label htmlFor="transfer-amount" className="sr-only">
                Amount to transfer
              </label>
              <input
                id="transfer-amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full flex-1 bg-transparent border-b border-black/20 dark:border-white/20 text-black dark:text-white text-[18px] p-[4px]"
              />
            </div>
            <span className="rate-pill bg-[rgba(37,99,235,0.15)] border border-[rgba(37,99,235,0.3)] text-[#93c5fd] p-[6px_10px] rounded-full text-[10px]">
              {senderCurrency} → {recipientCurrency} @ {rate.toFixed(2)}
            </span>
          </fieldset>

          <div className="quick-amounts flex gap-[8px] mt-[8px]">
            {quickAmounts.map((amt) => (
              <button
                key={amt}
                onClick={() => setAmount(amt)}
                className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 py-[8px] px-[12px] rounded-[6px] cursor-pointer text-[#94a3b8] text-[11px] transition ease-in-out duration-200 hover:bg-blue-600 hover:text-white hover:scale-105"
              >
                ${amt}
              </button>
            ))}
            <button onClick={() => setAmount(268493)}>All</button>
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
          {/* <div className="form grid grid-cols-2 gap-[10px]"> */}
          <fieldset className=" grid grid-cols-2 gap-[10px]">
            <legend className="sr-only">Recipient bank details</legend>

            {/* Account Holder Name */}
            <label
              htmlFor="recipientName"
              className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]"
            >
              Account holder name
              <input
                id="recipientName"
                name="recipientName"
                type="text"
                placeholder="John Doe"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                required
                autoComplete="name"
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
            </label>

            {/* Email */}
            <label
              htmlFor="recipientEmail"
              className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]"
            >
              Email
              <input
                id="recipientEmail"
                name="recipientEmail"
                type="email"
                placeholder="user@mail.com"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                required
                autoComplete="email"
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
            </label>

            {/* Recipient Country */}
            <label
              htmlFor="recipientCountry"
              className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]"
            >
              Recipient country
              <select
                id="recipientCountry"
                name="recipientCountry"
                value={recipientCountryCode}
                onChange={(e) => setRecipientCountryCode(e.target.value)}
                required
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              >
                {COUNTRIES.map((c) => (
                  <option
                    key={c.code}
                    value={c.code}
                    className="bg-gray-900 text-white"
                  >
                    {c.name}
                  </option>
                ))}
              </select>
            </label>

            {/* Recipient Currency */}
            <label
              htmlFor="recipientCurrency"
              className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]"
            >
              Recipient currency
              <select
                id="recipientCurrency"
                name="recipientCurrency"
                value={recipientCurrency}
                onChange={(e) => setRecipientCurrency(e.target.value)}
                required
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              >
                {RECIPIENT_CURRENCIES.map((cur) => (
                  <option
                    key={cur}
                    value={cur}
                    className="bg-gray-900 text-white"
                  >
                    {cur}
                  </option>
                ))}
              </select>
            </label>

            {/* Bank Name */}
            <label
              htmlFor="bankName"
              className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]"
            >
              Bank name
              <input
                id="bankName"
                name="bankName"
                type="text"
                placeholder="Enter bank name"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                required
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
            </label>

            {/* Account / IBAN */}
            <label
              htmlFor="ibanOrAccount"
              className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]"
            >
              Account number / IBAN
              <input
                id="ibanOrAccount"
                name="ibanOrAccount"
                type="text"
                placeholder={
                  recipientCountry?.ibanExample ||
                  "Enter account number or IBAN"
                }
                value={ibanOrAccount}
                onChange={(e) => setIbanOrAccount(e.target.value)}
                required
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
            </label>

            {/* SWIFT / BIC */}
            <label
              htmlFor="swiftBic"
              className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]"
            >
              SWIFT / BIC code
              <input
                id="swiftBic"
                name="swiftBic"
                type="text"
                placeholder={
                  recipientCountry?.swiftExample ||
                  "8–11 character bank identifier"
                }
                value={swiftBic}
                onChange={(e) => setSwiftBic(e.target.value)}
                required
                aria-describedby="swiftHelp"
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
              <small
                id="swiftHelp"
                className="block text-[11px] text-gray-500 mt-[2px]"
              >
                Provided by the recipient’s bank
              </small>
            </label>

            {/* Memo */}
            <label
              htmlFor="memo"
              className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]"
            >
              Description / memo
              <input
                id="memo"
                name="memo"
                type="text"
                placeholder="Optional transaction note"
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
            </label>

            {/* Transaction PIN */}
            <label
              htmlFor="pin"
              className="text-[13px] mt-[12px] block text-gray-700 dark:text-[#94a3b8]"
            >
              Transaction PIN
              <input
                id="pin"
                name="pin"
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                required
                aria-describedby="pinHelp"
                className="w-full mt-[4px] p-[8px] rounded-[6px] border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white outline-none focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
              />
              <small
                id="pinHelp"
                className="block text-[11px] text-gray-500 mt-[2px]"
              >
                This is your transaction PIN, not your login password
              </small>
            </label>
          </fieldset>
          {/* </div> */}
        </div>

        {/* FX Summary */}
        <div className="fx-card text-[12px] bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.1)] rounded-[10px] p-[10px] mx-[20px]">
          <h4 className="flex justify-start items-center gap-[5px] text-[12px] font-[600] mb-[5px]">
            <Image
              src="/change.png"
              alt="Exchange icon"
              className="p-[3px] bg-gradient-to-r from-yellow-500 to-orange-600 rounded-[8px]"
              width={16}
              height={16}
            />
            Exchange summary
          </h4>
          <div className="fx-grid grid grid-cols-2 gap-[10px] mt-[8px]">
            <div className="fx-item bg-black/4 dark:bg-white/4 border border-black/8 dark:border-[rgba(255,255,255,0.08)] p-[10px] rounded-[10px]">
              <span className="text-[12px] font-[500] text-gray-800 dark:text-[#94a3b8]">
                Exchange rate
              </span>
              <strong className="text-[14px] block mt-[6px]">
                1 {senderCurrency} = {rate.toFixed(2)} {recipientCurrency}
              </strong>
            </div>
            <div className="fx-item bg-black/4 dark:bg-white/4 border border-black/8 dark:border-[rgba(255,255,255,0.08)] p-[10px] rounded-[10px]">
              <span className="text-[12px] font-[500] text-gray-800 dark:text-[#94a3b8]">
                Recipient gets
              </span>
              <strong className="text-[14px] block mt-[6px]">
                {recipientCurrency}{" "}
                {recipientGets.toLocaleString(undefined, {
                  maximumFractionDigits: 2,
                })}
              </strong>
            </div>
            <div className="fx-item bg-black/4 dark:bg-white/4 border border-black/8 dark:border-[rgba(255,255,255,0.08)] p-[10px] rounded-[10px]">
              <span className="text-[12px] font-[500] text-gray-800 dark:text-[#94a3b8]">
                Transfer fee
              </span>
              <strong className="text-[14px] block mt-[6px]">
                ${fee.toFixed(2)}
              </strong>
            </div>
            <div className="fx-item bg-black/4 dark:bg-white/4 border border-black/8 dark:border-[rgba(255,255,255,0.08)] p-[10px] rounded-[10px]">
              <span className="text-[12px] font-[500] text-gray-800 dark:text-[#94a3b8]">
                Estimated delivery
              </span>
              <strong className="text-[14px] block mt-[6px]">
                1–3 business days
              </strong>
            </div>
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
                alt="Shield icon indicating SSL encryption"
                width={10}
                height={10}
              />
              SSL Encrypted
            </li>
            <li className="flex justify-center items-center gap-[3px] mb-[4px] text-[10px] font-[500]">
              <Image
                src="/database.png"
                alt="Database icon representing zero data storage"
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
            onClick={closePreviewModal} // clicking overlay closes modal
          >
            <div
              className="modal-container relative bg-[#1e293b] text-[#f3f4f6] rounded-[12px] p-[24px] w-[400px] max-w-[90%] shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
              onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
            >
              <h2 className="modal-title flex justify-center items-center gap-[5px] text-[18px] font-[700] mb-[14px] text-center pb-[10px] mb-[20px] border-b-2 border-white/10">
                <Image
                  src="/checked.png"
                  alt="Checkmark icon"
                  className="bg-gradient-to-r from-yellow-500 to-orange-600 p-[5px] rounded-[7px]"
                  width={22}
                  height={22}
                />
                Confirm international transfer
              </h2>

              {/* Close Button */}
              <button
                className="modal-close absolute top-[12px] right-[12px] bg-transparent border-none text-[18px] text-[#94a3b8] cursor-pointer"
                onClick={closePreviewModal}
              >
                ✕
              </button>

              {/* Transfer Summary */}
              <div className="modal-body bg-white/5 border border-white/10 p-[13px_20px] rounded-[10px]">
                <h4 className="flex justify-start items-center gap-[5px] text-[12px] font-[600] mb-[15px] pb-[8px] border-b border-white/10">
                  <Image
                    src="/invoice (2).png"
                    alt="Invoice icon"
                    width={22}
                    height={22}
                  />
                  Transfer Summary
                </h4>
                <div className="info-row flex justify-between mb-[8px] text-[11px]">
                  <span className="text-[#94a3b8]">Transfer amount</span>
                  <strong className="text-[#f3f4f6]">
                    {senderCurrency} {amount.toFixed(2)}
                  </strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[9px]">
                  <span className="text-[#94a3b8]">Recipient</span>
                  <strong className="text-[#f3f4f6]">
                    {recipientEmail || "user@mail.com"}
                  </strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[9px]">
                  <span className="text-[#94a3b8]">Account holder</span>
                  <strong className="text-[#f3f4f6]">
                    {recipientName || "—"}
                  </strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[9px]">
                  <span className="text-[#94a3b8]">Bank</span>
                  <strong className="text-[#f3f4f6]">{bankName || "—"}</strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[9px]">
                  <span className="text-[#94a3b8]">Account / IBAN</span>
                  <strong className="text-[#f3f4f6]">
                    {ibanOrAccount || "—"}
                  </strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[9px]">
                  <span className="text-[#94a3b8]">SWIFT/BIC</span>
                  <strong className="text-[#f3f4f6]">{swiftBic || "—"}</strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[9px]">
                  <span className="text-[#94a3b8]">Recipient country</span>
                  <strong className="text-[#f3f4f6]">
                    {recipientCountry.name}
                  </strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[9px]">
                  <span className="text-[#94a3b8]">Exchange rate</span>
                  <strong className="text-[#f3f4f6]">
                    1 {senderCurrency} = {rate.toFixed(2)} {recipientCurrency}
                  </strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[9px]">
                  <span className="text-[#94a3b8]">Recipient gets</span>
                  <strong className="text-[#f3f4f6]">
                    {recipientCurrency} {recipientGets.toFixed(2)}
                  </strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[9px]">
                  <span className="text-[#94a3b8]">Transfer fee</span>
                  <strong className="text-[#f3f4f6]">${fee.toFixed(2)}</strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[9px] border-bot  pb-[10px] mb-[15px] border-b border-white/10">
                  <span className="text-[#94a3b8]">Estimated delivery</span>
                  <strong className="text-[#f3f4f6]">1–3 business days</strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[9px]">
                  <span className="text-[#94a3b8]">
                    <strong className="text-[#f3f4f6]">Total Debit</strong>
                  </span>
                  <strong className="blue text-[#007bff] te">
                    {senderCurrency} {totalDebit.toFixed(2)}
                  </strong>
                </div>
                <div className="info-row flex justify-between mb-[8px] text-[9px]">
                  <span className="text-[#94a3b8]">Remaining Balance</span>
                  <strong className="text-[#f3f4f6]">$268,393.00</strong>
                </div>
              </div>

              {/* Important Notice */}
              <div className="notice flex justify-start items-start gap-[8px] bg-[rgba(202,47,0,0.1)] border-l-2 border-[rgba(251,191,36,1)] rounded-r-[8px] rounded-bl-[8px] p-[12px] my-[8px] text-[11px]">
                <Image
                  src="/warning.png"
                  alt="Warning icon"
                  className="bg-rgba(202,47,0,0.3)"
                  width={22}
                  height={22}
                />
                <div className="notice-text flex flex-col justify-start items-start">
                  <strong className="block mb-[6px] text-[#ffcd4d]">
                    Important Notice
                  </strong>
                  <p className="text-[#ffcd4d] text-[10px]">
                    International transfers may be subject to additional
                    compliance checks and intermediary bank fees. Please verify
                    all details carefully before proceeding.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="modal-actions flex justify-end gap-[10px]">
                <button
                  className="secondary py-[8px] px-[14px] rounded-[6px] border-0 cursor-pointer text-[10px] transition-all duration-200 ease-in-out w-full flex justify-center items-center gap-[5px] bg-white/10 text-[#f3f4f6] hover:bg-white/20"
                  onClick={closePreviewModal}
                >
                  <span>X</span>
                  Cancel
                </button>
                <button
                  className="primary py-[8px] px-[14px] rounded-[6px] border-0 cursor-pointer text-[10px] transition-all duration-200 ease-in-out w-full flex justify-center items-center gap-[5px] bg-gradient-to-r from-yellow-500 to-orange-600"
                  onClick={startProcessing}
                >
                  <Image
                    src="/checked.png"
                    alt="Checkmark icon indicating confirmation"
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
                Processing international transfer...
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
                  <strong>
                    {" "}
                    {senderCurrency} {amount.toFixed(2)}
                  </strong>
                </div>
                <div className="info-row flex justify-between text-[14px]">
                  <span className="text-[#94a3b8]">Recipient</span>
                  <strong>{recipientEmail || "user@mail.com"}</strong>
                </div>
                <div className="info-row flex justify-between text-[14px]">
                  <span className="text-[#94a3b8]">Bank</span>
                  <strong>{bankName || "—"}</strong>
                </div>
                <div className="info-row flex justify-between text-[14px]">
                  <span className="text-[#94a3b8]">Account / IBAN</span>
                  <strong>{ibanOrAccount || "—"}</strong>
                </div>
                <div className="info-row flex justify-between text-[14px]">
                  <span className="text-[#94a3b8]">SWIFT/BIC</span>
                  <strong>{swiftBic || "—"}</strong>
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
