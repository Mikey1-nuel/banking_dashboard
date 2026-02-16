"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const grants = [
  {
    name: "Small Business Grant",
    desc: "Up to $50,000 in funding for small business startups and expansion projects.",
    details: [
      "No collateral required",
      "Flexible repayment terms",
      "Business mentorship included",
    ],
    grantImage: "/building.png",
    checkMark: "/check-mark.png",
    arrowImage: "/right-arrow.png",
    imgBg: "#E6F0FA",
    btnColor: "#007BFF",
  },
  {
    name: "Education Grant",
    desc: "Accessible programs to help you pursue education, training, and personal growth",
    details: [
      "Up to $25,000 per year",
      "Merit-based selection",
      "Career guidance support",
    ],
    grantImage: "/book.png",
    checkMark: "/check-mark (1).png",
    arrowImage: "/right-arrow (1).png",
    imgBg: "#EAF7EA",
    btnColor: "#2ECC71",
  },
  {
    name: "Home Ownership Grant",
    desc: "Down payment assistance and closing cost support for first-time homebuyers.",
    details: [
      "Up to $15,000 assistance",
      "First-time buyer priority",
      "Homebuyer education",
    ],
    grantImage: "/house.png",
    checkMark: "/check-mark (2).png",
    arrowImage: "/right-arrow (2).png",
    imgBg: "#F3F0FF",
    btnColor: "#3F51B5",
  },
  {
    name: "Emergency Relief Grant",
    desc: "Immediate support during unexpected challenges, emergencies, or hardships.",
    details: [
      "Quick approval process",
      "Up to $10,000 immediate",
      "24/7 application support",
    ],
    grantImage: "/siren.png",
    checkMark: "/check-mark (6).png",
    arrowImage: "/right-arrow (6).png",
    imgBg: "#FFF8E1",
    btnColor: "#DC2626",
  },
  {
    name: "Community Development",
    desc: "Support for community projects, non-profits, and local development initiatives.",
    details: [
      "Up to $100,000 funding",
      "Community impact focus",
      "Ongoing project support",
    ],
    grantImage: "/public-relation.png",
    checkMark: "/check-mark (4).png",
    arrowImage: "/right-arrow (4).png",
    imgBg: "#EFEAFF",
    btnColor: "#6C5CE7",
  },
  {
    name: "Healthcare Grant",
    desc: "Medical expense assistance and healthcare accessibility support programs.",
    details: [
      "Medical bill assistance",
      "Prescription drug support",
      "Health insurance help",
    ],
    grantImage: "/hospital.png",
    checkMark: "/check-mark (5).png",
    arrowImage: "/right-arrow (5).png",
    imgBg: "#FFF0EB",
    btnColor: "#FF6F61",
  },
];

const grantStages = [
  "Application Submitted",
  "Under Review",
  "Approved",
  "Disbursed",
  "Report Due",
];

const applications = [
  {
    id: "G-142",
    name: "Student Aid",
    amount: 200000,
    status: "Approved",
    deadline: "-",
    action: "View Report",
  },
  {
    id: "G-157",
    name: "Start-up Grant",
    amount: 500000,
    status: "Under Review",
    deadline: "Nov 30",
    action: "Track",
  },
];

interface Documents {
  proposal: File | null;
  cac: File | null;
  id: File | null;
}

export default function GrantsDashboard() {
  const [userName] = useState("Michael");
  const [totalFunding] = useState(300000);
  const [activeApplications] = useState(2);
  const [newOpportunities] = useState(3);

  const [showDetails, setShowDetails] = useState<any | null>(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState<string>(
    "Application Submitted"
  );
  const [notification, setNotification] = useState<string | null>(null);

  const [documents, setDocuments] = useState<Documents>({
    proposal: null,
    cac: null,
    id: null,
  });

  const handleFileUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    type: keyof Documents
  ) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setDocuments((prev) => ({ ...prev, [type]: file }));
    }
  };

  const allUploaded = documents.proposal && documents.cac && documents.id;

  // Form submit handler
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // stop page reload

    if (!allUploaded) {
      alert("⚠️ Please upload all required documents before submitting.");
      return;
    }

    // Here you could also validate other fields (amount, project details, etc.)

    // Trigger backend submission here
    alert("✅ Application submitted. Your grant is now under review.");

    // Update application status
    setApplicationStatus("Under Review");

    // Notify user
    setNotification(
      "✅ All required documents uploaded. Your application is now under review."
    );

    // Close modal if you want
    setShowApplicationModal(false);
  };

  return (
    <main className="grants-dashboard flex flex-col gap-[10px]">
      {/* Header / Overview */}
      <div className="overview card  text-white border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.25)] flex justify-between items-start bg-[linear-gradient(to_bottom_right,#0a75a7_0%,#02547e_60%,#032a3f_100%)] p-[10px] rounded-[10px_10px_0_0] w-full relative ">
        <div>
          <h2 className="mb-[8px] font-[700] text-[20px]">
            🎓 Grants & Aid Dashboard
          </h2>
          {/* <p>👋 Welcome, {userName}!</p> */}
          <p className="m-[4px_0] text-[14px]">
            💰 Total Grants Received:{" "}
            <strong>${totalFunding.toLocaleString()}</strong>
          </p>
          <p className="m-[4px_0] text-[14px]">
            📑 Active Applications: <strong>{activeApplications}</strong>
          </p>
          <p className="m-[4px_0] text-[14px]">
            🔔 New Opportunities Available: <strong>{newOpportunities}</strong>
          </p>
        </div>
        <div className="overview-actions flex gap-[12px] flex-wrap">
          <button className="border-none rounded-[8px] p-[8px_17px] cursor-pointer text-[12px] font-[500] -none bg-[rgba(188,229,253,0.07)] shadow-[0_4px_12px_rgba(0,0,0,0.3)] hover:bg-[rgba(188,229,253,0.1)] hover:translate-y-(-1px)">
            View My Applications
          </button>
          <button className="border-none rounded-[8px] p-[8px_17px] cursor-pointer text-[12px] font-[500] outline-none bg-[rgba(188,229,253,0.07)] shadow-[0_4px_12px_rgba(0,0,0,0.3)] hover:bg-[rgba(188,229,253,0.1)] hover:translate-y-(-1px)">
            Browse Grants
          </button>
          <button className="border-none rounded-[8px] p-[8px_17px] cursor-pointer text-[12px] font-[500] outline-none bg-[rgba(188,229,253,0.07)] shadow-[0_4px_12px_rgba(0,0,0,0.3)] hover:bg-[rgba(188,229,253,0.1)] hover:translate-y-(-1px)">
            Submit Report
          </button>
        </div>
      </div>

      {/* Available Grants */}
      <div className="packages card  border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
        <h3 className="mb-[12px] font-[700] text-[16px]">
          🌟 Available Grants
        </h3>
        <div className="package-grid grid grid-cols-3 gap-[18px]">
          {grants.map((grant) => (
            <div
              key={grant.name}
              className="grants flex flex-col items-start justify-start p-[15px] border border-[rgba(235,236,238,0.2)] bg-[rgba(188,229,253,0.02)] shadow-[0_4px_12px_rgba(0,0,0,0.3)] backdrop-blur-[12px] rounded-[15px] hover:-translate-y-[4px] shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
            >
              {/* Grant Image */}
              <div className="grants-card-img mb-[10px] inline-flex justify-start items-center w-full">
                <Image
                  src={grant.grantImage}
                  alt={`Image for ${grant.name} grant`}
                  width={40}
                  height={40}
                  style={{ backgroundColor: grant.imgBg }}
                  className="grants-card-img1 p-[8px] rounded-[10px] backdrop-blur-[12px]"
                />
              </div>

              {/* Grant Details */}
              <div className="grants-card- flex flex-col items-start justify-start gap-[5px] p-0">
                <h2 className="text1 text-center text-[16px] font-[600] mb-0">
                  {grant.name}
                </h2>
                <p className="text2 text-[12px] text-left font-[300] leading-[1.5]">
                  {grant.desc}
                </p>

                {/* Grant Features / Details */}
                {grant.details.map((d, i) => (
                  <span
                    key={i}
                    className="text14 text-[11px] leading-[1] font-[500] flex items-center justify-center gap-[10px]"
                  >
                    <Image
                      src={grant.checkMark}
                      alt={`Checkmark for ${d}`}
                      width={23}
                      height={23}
                      className="rounded-[50%] p-[3px]"
                    />
                    {d}
                  </span>
                ))}

                {/* Action Buttons */}
                <button
                  style={{ backgroundColor: grant.btnColor }}
                  className="primary w-full text-white flex justify-center items-center gap-[5px] rounded-[8px] p-[8px_17px] cursor-pointer text-[12px] font-[500] outline-none"
                  onClick={() => setShowDetails(grant)}
                >
                  Learn More
                  <Image
                    src="/right-arrow (7).png"
                    alt="Right arrow icon"
                    width={12}
                    height={12}
                  />
                </button>

                <button
                  style={{ color: grant.btnColor }}
                  className="secondary w-full border border-black/10 dark:border-[rgba(235,236,238,0.2)] rounded-[8px] p-[8px_17px] cursor-pointer text-[12px] font-[500] outline-none"
                  onClick={() => setShowApplicationModal(true)}
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* My Applications */}
      <div className="applications card  border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
        <h3 className="mb-[12px] font-[700] text-[16px]">📋 My Applications</h3>
        <table className="w-full text-[12px] border-collapse">
          <thead>
            <tr>
              <th
                scope="col"
                className="bg-[#0A0F1C] text-white border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px]"
              >
                ID
              </th>
              <th
                scope="col"
                className="bg-[#0A0F1C] text-white border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px]"
              >
                Grant Name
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
                Status
              </th>
              <th
                scope="col"
                className="bg-[#0A0F1C] text-white border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px]"
              >
                Deadline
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
            {applications.map((app) => (
              <tr key={app.id}>
                <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                  {app.id}
                </td>
                <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                  {app.name}
                </td>
                <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                  ${app.amount.toLocaleString()}
                </td>
                <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                  {app.status}
                </td>
                <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                  {app.deadline}
                </td>
                <td className="border-b border-[#ddd] dark:border-[#333] p-[10px_5px] text-center text-[12px] h-[30px]">
                  <button className="p-[6px_10px] text-[12px] border border-black/10 dark:border-white/10 rounded-[8px] bg-[rgba(188,229,253,0.07)]">
                    {app.action}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Status Tracker */}
      <div className="status-tracker card  border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
        <h3 className="mb-[12px] font-[700] text-[16px]">
          📊 Grant Status Tracker
        </h3>
        {applications.map((app) => {
          const currentIndex = grantStages.indexOf(app.status);

          return (
            <div
              key={app.id}
              className="tracker-steps flex justify-between items-center gap-[12px] mb-[10px]"
            >
              {grantStages.map((stage, index) => {
                const isCompleted = index < currentIndex;
                const isCurrent = index === currentIndex;

                return (
                  <div
                    key={stage}
                    className={`tracker-step flex-1 text-center p-[10px] rounded-[8px] bg-black/10 dark:bg-white/5 border border-[rgba(255,255,255,0.1)] ${
                      isCompleted
                        ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-500"
                        : isCurrent
                        ? "bg-amber-500/15 border-amber-500/40 text-amber-500 font-semibold"
                        : "bg-black/10 dark:bg-white/5 border-white/10 text-gray-400"
                    }  `}
                  >
                    <span className="step-icon block text-[18px] mb-[6px]">
                      {isCompleted ? "✅" : isCurrent ? "🟡" : "⚪"}
                    </span>
                    <span className="step-label text-[13px]">{stage}</span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Notifications */}
      <div className="notifications card  border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
        <h3 className="mb-[12px] font-[700] text-[16px]">💬 Notifications</h3>
        <ul className="grid gap-[8px]">
          <li className="text-[12px] p-[10px] rounded-[10px] border border-[rgba(16,185,129,0.4)] bg-[rgba(16,185,129,0.15)] dark:text-[#d1fae5]">
            ✅ Your “Student Education Aid” has been approved!
          </li>
          <li className="text-[12px] p-[10px] rounded-[10px] border border-[rgba(245,158,11,0.4)] bg-[rgba(245,158,11,0.15)] dark:text-[#fde68a]">
            ⚠️ Your “Start-up Grant” application is missing a bank statement.
          </li>
        </ul>
      </div>

      {/* Support & FAQs */}
      <div className="support card  border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
        <h3 className="mb-[12px] font-[700] text-[16px]">❓ FAQs & Support</h3>
        <p className="m-[6px_0] text-[12px] text-gray-900 dark:text-[#cbd5e1] my-[6px]">
          What is a grant?
        </p>
        <p className="m-[6px_0] text-[12px] text-gray-900 dark:text-[#cbd5e1] my-[6px]">
          Can I apply for more than one grant?
        </p>
      </div>

      {/* Disbursement Info */}
      <div className="disbursement card  border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
        <h3 className="mb-[12px] font-[700] text-[16px]">
          💸 Disbursement Info
        </h3>
        <p className="m-[6px_0] text-[12px] text-gray-900 dark:text-[#cbd5e1] my-[6px]">
          Funds credited to $Bank – 1234567890
        </p>
      </div>

      {/* Compliance */}
      <div className="compliance card  border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
        <h3 className="mb-[12px] font-[700] text-[16px]">
          ⚖️ Terms & Compliance
        </h3>
        <p className="m-[6px_0] text-[12px] text-gray-900 dark:text-[#cbd5e1] my-[6px]">
          Funds must be used for stated purpose; misuse may void the grant.
        </p>
      </div>

      {/* Grant Details Modal */}
      {showDetails && (
        <div
          className="modal-overlay flex items-center justify-center fixed bg-[rgba(15,23,42,0.6)] backdrop-blur-[6px] inset-0 z-100"
          onClick={() => setShowDetails(null)}
        >
          <div
            className="modal-container bg-[#1e293b] text-[#f3f4f6] rounded-[12px] p-[24px] w-[520px] max-w-[90%] shadow-[0_8px_24px_rgba(0,0,0,0.4)] animate-fadeInUp"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="mb-[12px] text-[18px] font-[700]">
              {showDetails.name}
            </h3>
            <p className="text-[14px]">{showDetails.desc}</p>
            <ul className="pl-[8px] my-[8px]">
              {showDetails.details.map((d: string, i: number) => (
                // <li key={i}>{d}</li>
                <li
                  key={i}
                  className="text14 text-[11px] leading-[1] font-[500] flex items-center justify-start gap-[10px]"
                >
                  <Image
                    src={showDetails.checkMark}
                    alt={`Checkmark for ${d}`}
                    width={23}
                    height={23}
                    className="rounded-[50%] p-[3px]"
                  />
                  {d}
                </li>
              ))}
            </ul>
            <div className="modal-actions flex justify-end gap-[10px] mt-[14px]">
              <button
                onClick={() => setShowDetails(null)}
                className=" py-[8px] px-[14px] rounded-[6px] border-0 cursor-pointer text-[12px] transition-all duration-200 ease-in-out w-full flex justify-center items-center gap-[5px] bg-white/10 text-[#f3f4f6] hover:bg-white/20"
              >
                Close
              </button>
              <button
                className="primary py-[8px] px-[14px] rounded-[6px] border-0 cursor-pointer text-[12px] transition-all duration-200 ease-in-out w-full flex justify-center items-center gap-[5px] bg-gradient-to-r from-yellow-500 to-orange-600"
                onClick={() => setShowApplicationModal(true)}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {showApplicationModal && (
        <div
          className="modal-overlay flex items-center justify-center fixed bg-[rgba(15,23,42,0.6)] backdrop-blur-[6px] inset-0 z-100"
          onClick={() => setShowApplicationModal(false)}
        >
          <div
            className="modal-container bg-[#1e293b] text-[#f3f4f6] rounded-[12px] p-[24px] w-[520px] max-w-[90%] shadow-[0_8px_24px_rgba(0,0,0,0.4)] animate-fadeInUp"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="mb-[12px] text-[18px] font-[700]">
              Grant Application Form
            </h3>
            <form onSubmit={handleSubmit} className="grid gap-[8px]">
              {/* Grant Type & Amount */}
              <div className="grant-type-et-amount w-full flex justify-center items-center gap-[10px]">
                <div className="w-full flex flex-col text-[12px] text-[#94a3b8]">
                  <label htmlFor="grant-type">Grant Type</label>
                  <select
                    id="grant-type"
                    className="text-[10px] mt-[6px] p-[10px] rounded-[8px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.06)] text-white outline-none focus:border-[#2563eb] focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
                  >
                    {grants.map((grant) => (
                      <option
                        className="bg-[#16222f]"
                        key={grant.name}
                        value={grant.name}
                      >
                        {grant.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="w-full flex flex-col text-[12px] text-[#94a3b8]">
                  <label htmlFor="amount-requested">Amount Requested</label>
                  <input
                    id="amount-requested"
                    type="number"
                    className="text-[10px] mt-[6px] p-[10px] rounded-[8px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.06)] text-white outline-none focus:border-[#2563eb] focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="flex flex-col text-[12px] text-[#94a3b8]">
                <label htmlFor="project-details">Project Details</label>
                <textarea
                  id="project-details"
                  className="text-[10px] mt-[6px] p-[10px] rounded-[8px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.06)] text-white min-h-[100px] outline-none focus:border-[#2563eb] focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
                />
              </div>

              {/* Documents Section */}
              <div className="documents card border border-black/10 dark:border-white/10 rounded-[12px] p-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
                <h3 className="mb-[8px] font-[700] text-[14px]">
                  📁 Documents
                </h3>

                {/* Proposal */}
                <div className="doc-upload">
                  <label
                    htmlFor="proposal-upload"
                    className="flex flex-col text-[12px] text-[#94a3b8]"
                  >
                    Upload Proposal
                  </label>
                  <input
                    id="proposal-upload"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    aria-describedby="proposal-status"
                    onChange={(e) => handleFileUpload(e, "proposal")}
                    className="text-[10px] mt-[6px] p-[10px] rounded-[8px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.06)] text-white outline-none focus:border-[#2563eb] focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
                  />
                  {documents.proposal && (
                    <span id="proposal-status" className="uploaded">
                      ✅ {documents.proposal.name}
                    </span>
                  )}
                </div>

                {/* CAC */}
                <div className="doc-upload">
                  <label
                    htmlFor="cac-upload"
                    className="flex flex-col text-[12px] text-[#94a3b8]"
                  >
                    Upload CAC Certificate
                  </label>
                  <input
                    id="cac-upload"
                    type="file"
                    accept=".pdf,.jpg,.png"
                    aria-describedby="cac-status"
                    onChange={(e) => handleFileUpload(e, "cac")}
                    className="text-[10px] mt-[6px] p-[10px] rounded-[8px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.06)] text-white outline-none focus:border-[#2563eb] focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
                  />
                  {documents.cac && (
                    <span id="cac-status" className="uploaded">
                      ✅ {documents.cac.name}
                    </span>
                  )}
                </div>

                {/* ID Proof */}
                <div className="doc-upload">
                  <label
                    htmlFor="id-upload"
                    className="flex flex-col text-[12px] text-[#94a3b8]"
                  >
                    Upload ID Proof
                  </label>
                  <input
                    id="id-upload"
                    type="file"
                    accept=".jpg,.png,.pdf"
                    aria-describedby="id-status"
                    onChange={(e) => handleFileUpload(e, "id")}
                    className="text-[10px] mt-[6px] p-[10px] rounded-[8px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.06)] text-white outline-none focus:border-[#2563eb] focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)]"
                  />
                  {documents.id && (
                    <span id="id-status" className="uploaded">
                      ✅ {documents.id.name}
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="modal-actions flex justify-end gap-[10px] mt-[14px]">
                <button
                  type="button"
                  onClick={() => setShowApplicationModal(false)}
                  className="py-[8px] px-[14px] rounded-[6px] border-0 cursor-pointer text-[12px] transition-all duration-200 ease-in-out w-full flex justify-center items-center gap-[5px] bg-white/10 text-[#f3f4f6] hover:bg-white/20"
                >
                  Cancel
                </button>

                <button
                  type="submit"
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
