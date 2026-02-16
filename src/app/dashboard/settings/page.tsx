"use client";

import React, { useState, useEffect } from "react";

type SecuritySettings = {
  saveLogs: boolean;
  emailAlerts: boolean;
  twoFAEnabled: boolean;
};

export default function AccountSettings() {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const [activeTab, setActiveTab] = useState<
    "details" | "password" | "security" | "activity"
  >("details");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [homeAddress, setHomeAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [saveLogs, setSaveLogs] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  const [lastChanged, setLastChanged] = useState("N/A");
  const [activityLogs, setActivityLogs] = useState([]);

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!token) return;

    async function fetchDetails() {
      const res = await fetch("http://localhost:8000/api/account", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setFirstName(data.first_name || "");
      setLastName(data.last_name || "");
      setEmail(data.email || "");
      setPhoneNumber(data.phone_number || "");
      setHomeAddress(data.home_address || "");
      setCity(data.city || "");
      setState(data.state || "");
      setCountry(data.country || "");
    }

    async function fetchSecuritySettings() {
      const res = await fetch(
        "http://localhost:8000/api/user/account/security",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      setSaveLogs(data.saveLogs);
      setEmailAlerts(data.emailAlerts);
      setTwoFAEnabled(data.twoFAEnabled);
      setLastChanged(data.lastChanged || "N/A");
    }

    async function fetchActivityLogs() {
      const res = await fetch(
        "http://localhost:8000/api/user/account/activity",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      const logsArray = Array.isArray(data) ? data : data.logs || [];
      setActivityLogs(logsArray.slice(0, 20));
    }

    fetchDetails();
    fetchSecuritySettings();
    fetchActivityLogs();
  }, [token]);

  const handleDetailsUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    // try {
    //   const res = await fetch("http://localhost:8000/api/account/update", {
    //     method: "PUT",
    //     headers: {
    //       "Content-Type": "application/json",
    //       Authorization: `Bearer ${token}`,
    //     },
    //     body: JSON.stringify({
    //       first_name: firstName,
    //       last_name: lastName,
    //       email,
    //       phone_number: phoneNumber,
    //       home_address: homeAddress,
    //       city,
    //       state,
    //       country,
    //     }),
    //   });

    //   if (res.ok) {
    //     setSuccess("Details updated successfully.");
    //     setError("");
    //   } else {
    //     const errorData = await res.json();
    //     setError(errorData.error || "Failed to update details.");
    //     setSuccess("");
    //   }
    // } catch (err) {
    //   setError("Something went wrong while updating details.");
    //   setSuccess("");
    // } finally {
    //   setShowModal(true);
    // }
    try {
      // Simulate success or error manually
      const simulateSuccess = true; // toggle this for testing

      if (simulateSuccess) {
        setSuccess("Details updated successfully.");
        setError("");
      } else {
        setError("Failed to update details.");
        setSuccess("");
      }
    } catch (err) {
      setError("Something went wrong while updating details.");
      setSuccess("");
    } finally {
      setShowModal(true);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    // e.preventDefault();
    // if (!oldPassword || !newPassword || !confirmPassword) {
    //   setError("All password fields are required.");
    //   return;
    // }
    // if (newPassword !== confirmPassword) {
    //   setError("New passwords do not match.");
    //   return;
    // }

    // const res = await fetch(
    //   "http://localhost:8000/api/account/change-password",
    //   {
    //     method: "PUT",
    //     headers: {
    //       "Content-Type": "application/json",
    //       Authorization: `Bearer ${token}`,
    //     },
    //     body: JSON.stringify({ oldPassword, newPassword }),
    //   }
    // );

    // if (res.ok) {
    //   setSuccess("Password changed successfully.");
    //   setOldPassword("");
    //   setNewPassword("");
    //   setConfirmPassword("");
    // } else {
    //   setError("Failed to change password.");
    //   setSuccess("");
    // }
    // setShowModal(true);

    try {
      // Simulate success or error manually
      const simulateSuccess = true; // toggle this for testing

      if (simulateSuccess) {
        setSuccess("Details updated successfully.");
        setError("");
      } else {
        setError("Failed to update details.");
        setSuccess("");
      }
    } catch (err) {
      setError("Something went wrong while updating details.");
      setSuccess("");
    } finally {
      setShowModal(true);
    }
  };

  const handleClearLogs = async () => {
    await fetch("http://localhost:8000/api/user/account/activity/clear", {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setActivityLogs([]);
  };

  const handleToggle2FA = async () => {
    const res = await fetch(
      "http://localhost:8000/api/user/account/toggle-2fa",
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    if (res.ok) {
      const data = await res.json();
      setTwoFAEnabled(data.twoFAEnabled);
      setLastChanged(new Date().toLocaleString());
    }
  };

  const updateSecuritySettings = async (settings: SecuritySettings) => {
    await fetch("http://localhost:8000/api/user/account/security/update", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(settings),
    });
  };

  // Add toggle handlers that persist settings
  const handleSaveLogsToggle = () => {
    const newValue = !saveLogs;
    setSaveLogs(newValue);
    updateSecuritySettings({ saveLogs: newValue, emailAlerts, twoFAEnabled });
  };

  const handleEmailAlertsToggle = () => {
    const newValue = !emailAlerts;
    setEmailAlerts(newValue);
    updateSecuritySettings({ saveLogs, emailAlerts: newValue, twoFAEnabled });
  };

  return (
    <div className="account-settings-container">
      <div className="tab-nav w-full flex justify-start gap-[0.5rem] mb-[10px] overflow-x-auto">
        <button
          className={`p-[0.5rem_1rem] bg-transparent rounded-[6px] cursor-pointer text-[1rem] font-[700] ${
            activeTab === "details"
              ? "active-tab border-b-[3px] border-[#00bfff]"
              : ""
          }`}
          onClick={() => setActiveTab("details")}
        >
          Personal Details
        </button>
        <button
          className={`p-[0.5rem_1rem] bg-transparent rounded-[6px] cursor-pointer text-[1rem] font-[700] ${
            activeTab === "password"
              ? "active-tab border-b-[3px] border-[#00bfff]"
              : ""
          }`}
          onClick={() => setActiveTab("password")}
        >
          Change Password
        </button>
        <button
          className={`p-[0.5rem_1rem] bg-transparent rounded-[6px] cursor-pointer text-[1rem] font-[700] ${
            activeTab === "security"
              ? "active-tab border-b-[3px] border-[#00bfff]"
              : ""
          }`}
          onClick={() => setActiveTab("security")}
        >
          Security
        </button>

        <button
          className={`p-[0.5rem_1rem] bg-transparent rounded-[6px] cursor-pointer text-[1rem] font-[700] ${
            activeTab === "activity"
              ? "active-tab border-b-[3px] border-[#00bfff]"
              : ""
          }`}
          onClick={() => setActiveTab("activity")}
        >
          Activity Logs
        </button>
      </div>

      {activeTab === "details" && (
        <div className="account-setting shadow-[3px_4px_8px_rgba(0,0,0,0.6)] p-[20px] bg-black/5 dark:bg-white/5">
          <h2 className="section-header mb-[1rem] text-[1.2rem] font-[500]">
            Edit Personal Details
          </h2>
          <form
            onSubmit={handleDetailsUpdate}
            className="form-section flex flex-col gap-[1rem] p-[1.5rem] rounded-[8px] w-full"
          >
            <div className="details-form grid grid-cols-2 gap-[10px] w-full">
              {/* First Name */}
              <label
                htmlFor="firstName"
                className="mb-[10px] text-[1rem] font-[500] flex flex-col items-start w-full"
              >
                First Name
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  aria-label="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  className="outline-none w-full border border-[#949494] focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)] p-[8px] rounded-[5px] text-[1rem] bg-transparent"
                />
              </label>

              {/* Last Name */}
              <label
                htmlFor="lastName"
                className="mb-[10px] text-[1rem] font-[500] flex flex-col items-start w-full"
              >
                Last Name
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  aria-label="Last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                  className="outline-none w-full border border-[#949494] focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)] p-[8px] rounded-[5px] text-[1rem] bg-transparent"
                />
              </label>

              {/* Email Address */}
              <label
                htmlFor="email"
                className="mb-[10px] text-[1rem] font-[500] flex flex-col items-start w-full"
              >
                Email Address
                <input
                  id="email"
                  name="email"
                  type="email"
                  aria-label="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="outline-none w-full border border-[#949494] focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)] p-[8px] rounded-[5px] text-[1rem] bg-transparent"
                />
              </label>

              {/* Phone Number */}
              <label
                htmlFor="phoneNumber"
                className="mb-[10px] text-[1rem] font-[500] flex flex-col items-start w-full"
              >
                Phone Number
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  aria-label="Phone number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  pattern="[0-9]{7,15}"
                  required
                  className="outline-none w-full border border-[#949494] focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)] p-[8px] rounded-[5px] text-[1rem] bg-transparent"
                />
              </label>

              {/* Home Address */}
              <label
                htmlFor="homeAddress"
                className="mb-[10px] text-[1rem] font-[500] flex flex-col items-start w-full"
              >
                Home Address
                <input
                  id="homeAddress"
                  name="homeAddress"
                  type="text"
                  aria-label="Home address"
                  value={homeAddress}
                  onChange={(e) => setHomeAddress(e.target.value)}
                  required
                  className="outline-none w-full border border-[#949494] focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)] p-[8px] rounded-[5px] text-[1rem] bg-transparent"
                />
              </label>

              {/* City */}
              <label
                htmlFor="city"
                className="mb-[10px] text-[1rem] font-[500] flex flex-col items-start w-full"
              >
                City
                <input
                  id="city"
                  name="city"
                  type="text"
                  aria-label="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                  className="outline-none w-full border border-[#949494] focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)] p-[8px] rounded-[5px] text-[1rem] bg-transparent"
                />
              </label>

              {/* State */}
              <label
                htmlFor="state"
                className="mb-[10px] text-[1rem] font-[500] flex flex-col items-start w-full"
              >
                State
                <input
                  id="state"
                  name="state"
                  type="text"
                  aria-label="State"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  required
                  className="outline-none w-full border border-[#949494] focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)] p-[8px] rounded-[5px] text-[1rem] bg-transparent"
                />
              </label>

              {/* Country */}
              <label
                htmlFor="country"
                className="mb-[10px] text-[1rem] font-[500] flex flex-col items-start w-full"
              >
                Country
                <input
                  id="country"
                  name="country"
                  type="text"
                  aria-label="Country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  required
                  className="outline-none w-full border border-[#949494] focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)] p-[8px] rounded-[5px] text-[1rem] bg-transparent"
                />
              </label>
            </div>

            {/* Update Button */}
            <div className="button-group flex justify-end gap-[1rem] mt-[1rem]">
              <button
                type="submit"
                className="primary bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 py-[8px] px-[12px] rounded-[6px] cursor-pointer text-black-700 dark:text-[#94a3b8] text-[12px] transition ease-in-out duration-200 hover:bg-blue-600 hover:text-white hover:scale-105 font-[500]"
              >
                Update
              </button>
            </div>

            {/* Modal for success/error messages */}
            {showModal && (
              <div
                className="modal-overlay flex items-center justify-center fixed bg-[rgba(15,23,42,0.6)] backdrop-blur-[6px] inset-0 z-50"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modalTitle"
                aria-describedby="modalDesc"
              >
                <div className="modal-content bg-[#1b213a] p-[20px_25px] rounded-[10px] w-[350px] text-center shadow-[0_6px_20px_rgba(0,0,0,0.2)] animate-fadeIn">
                  <h2 id="modalTitle" className="sr-only">
                    Update Status
                  </h2>
                  <div id="modalDesc">
                    {success && (
                      <p className="success-message text-green-500 text-[0.9rem] text-[14px]">
                        {success}
                      </p>
                    )}
                    {error && (
                      <p className="error-message text-red-500 text-[0.9rem] text-[14px]">
                        {error}
                      </p>
                    )}
                  </div>
                  <div className="modal-actions flex justify-center gap-[10px] mt-[10px]">
                    <button
                      onClick={() => setShowModal(false)}
                      className="btn-close primary bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 py-[8px] px-[12px] rounded-[6px] cursor-pointer text-black-700 dark:text-[#94a3b8] text-[12px] transition ease-in-out duration-200 hover:bg-blue-600 hover:text-white hover:scale-105 font-[500]"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      )}

      {activeTab === "password" && (
        <div className="account-setting shadow-[3px_4px_8px_rgba(0,0,0,0.6)] p-[20px] bg-black/5 dark:bg-white/5">
          <h2 className="section-header mb-[1rem] text-[1.2rem] font-[500]">
            Change Password
          </h2>
          <form
            onSubmit={handlePasswordChange}
            className="form-section flex flex-col gap-[1rem] p-[1.5rem] rounded-[8px] w-full"
          >
            <div className="password-form grid grid-cols-3 gap-[10px] w-full">
              {/* Old Password */}
              <label
                htmlFor="oldPassword"
                className="mb-[10px] text-[1rem] font-[500] flex flex-col items-start w-full"
              >
                Old Password
                <input
                  id="oldPassword"
                  name="oldPassword"
                  type="password"
                  aria-label="Old password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  required
                  className="outline-none w-full border border-[#949494] focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)] p-[8px] rounded-[5px] text-[1rem] bg-transparent"
                />
              </label>

              {/* New Password */}
              <label
                htmlFor="newPassword"
                className="mb-[10px] text-[1rem] font-[500] flex flex-col items-start w-full"
              >
                New Password
                <input
                  id="newPassword"
                  name="newPassword"
                  type="password"
                  aria-label="New password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={8}
                  className="outline-none w-full border border-[#949494] focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)] p-[8px] rounded-[5px] text-[1rem] bg-transparent"
                />
                <small className="text-[12px] text-gray-500 dark:text-gray-400 mt-[4px]">
                  Must be at least 8 characters.
                </small>
              </label>

              {/* Confirm New Password */}
              <label
                htmlFor="confirmPassword"
                className="mb-[10px] text-[1rem] font-[500] flex flex-col items-start w-full"
              >
                Confirm New Password
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  aria-label="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={8}
                  className="outline-none w-full border border-[#949494] focus:border-blue-600 focus:shadow-[0_0_0_2px_rgba(37,99,235,0.3)] p-[8px] rounded-[5px] text-[1rem] bg-transparent"
                />
              </label>
            </div>

            {/* Submit Button */}
            <div className="button-group flex justify-end gap-[1rem] mt-[1rem]">
              <button
                type="submit"
                className="primary bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 py-[8px] px-[12px] rounded-[6px] cursor-pointer text-black-700 dark:text-[#94a3b8] text-[12px] transition ease-in-out duration-200 hover:bg-blue-600 hover:text-white hover:scale-105 font-[500]"
              >
                Change Password
              </button>
            </div>

            {/* Modal for success/error messages */}
            {showModal && (
              <div
                className="modal-overlay flex items-center justify-center fixed bg-[rgba(15,23,42,0.6)] backdrop-blur-[6px] inset-0 z-50"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modalTitle"
                aria-describedby="modalDesc"
              >
                <div className="modal-content bg-[#1b213a] p-[20px_25px] rounded-[10px] w-[350px] text-center shadow-[0_6px_20px_rgba(0,0,0,0.2)] animate-fadeIn">
                  <h2 id="modalTitle" className="sr-only">
                    Password Update Status
                  </h2>
                  <div id="modalDesc">
                    {success && (
                      <p className="success-message text-green-500 text-[14px]">
                        {success}
                      </p>
                    )}
                    {error && (
                      <p className="error-message text-red-500 text-[14px]">
                        {error}
                      </p>
                    )}
                  </div>
                  <div className="modal-actions flex justify-center gap-[10px] mt-[10px]">
                    <button
                      onClick={() => setShowModal(false)}
                      className="btn-close primary bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 py-[8px] px-[12px] rounded-[6px] cursor-pointer text-black-700 dark:text-[#94a3b8] text-[12px] transition ease-in-out duration-200 hover:bg-blue-600 hover:text-white hover:scale-105 font-[500]"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      )}

      {activeTab === "security" && (
        <div className="account-setting shadow-[3px_4px_8px_rgba(0,0,0,0.6)] p-[20px] bg-black/5 dark:bg-white/5">
          <h2 className="section-header mb-[1rem] text-[1.2rem] font-[500]">
            Security Settings
          </h2>
          <p className="text-[12px] font-[500] mb-[5px]">
            These settings are what helps you keep your account secure.
          </p>

          <div className="security-options mt-[20px]">
            {/* Save Activity Logs */}
            <div className="toggle-input-para border border-[#171f36] p-[20px] mb-[10px]">
              <label
                className="toggle text-[14px] font-[700] mb-[10px] flex justify-between items-center gap-[10px] cursor-pointer"
                htmlFor="saveLogs"
              >
                Save my Activity Logs
                <input
                  id="saveLogs"
                  type="checkbox"
                  className="peer sr-only"
                  checked={saveLogs}
                  onChange={() => {
                    const newValue = !saveLogs;
                    setSaveLogs(newValue);
                    updateSecuritySettings({
                      saveLogs: newValue,
                      emailAlerts,
                      twoFAEnabled,
                    });
                  }}
                  aria-checked={saveLogs}
                />
                <span
                  className="slider relative w-[40px] h-[22px] cursor-pointer 
          bg-[#ccc] rounded-full transition-colors duration-300
          peer-checked:bg-[#1abc9c]
          before:content-[''] before:absolute before:left-[3px] before:top-[3px]
          before:w-[16px] before:h-[16px] before:bg-white before:rounded-full
          before:transition-transform before:duration-300
          peer-checked:before:translate-x-[18px]"
                  aria-hidden="true"
                ></span>
              </label>
              <p className="text-[12px] font-[500] mb-[5px]">
                Save all activity logs including unusual activity detected.
              </p>
            </div>

            {/* Email Alerts */}
            <div className="toggle-input-para border border-[#171f36] p-[20px] mb-[10px]">
              <label
                className="toggle text-[14px] font-[700] mb-[10px] flex justify-between items-center gap-[10px] cursor-pointer"
                htmlFor="emailAlerts"
              >
                Email me if I encounter unusual activity
                <input
                  id="emailAlerts"
                  type="checkbox"
                  className="peer sr-only"
                  checked={emailAlerts}
                  onChange={() => {
                    const newValue = !emailAlerts;
                    setEmailAlerts(newValue);
                    updateSecuritySettings({
                      saveLogs,
                      emailAlerts: newValue,
                      twoFAEnabled,
                    });
                  }}
                  aria-checked={emailAlerts}
                />
                <span
                  className="slider relative w-[40px] h-[22px] cursor-pointer 
          bg-[#ccc] rounded-full transition-colors duration-300
          peer-checked:bg-[#1abc9c]
          before:content-[''] before:absolute before:left-[3px] before:top-[3px]
          before:w-[16px] before:h-[16px] before:bg-white before:rounded-full
          before:transition-transform before:duration-300
          peer-checked:before:translate-x-[18px]"
                  aria-hidden="true"
                ></span>
              </label>
              <p className="text-[12px] font-[500] mb-[5px]">
                You will get email notifications whenever invalid login activity
                is detected.
              </p>
            </div>

            {/* Last Changed Info */}
            <p className="text-[12px] font-[500] mb-[5px]">
              Last changed: {lastChanged}
            </p>

            {/* 2FA Section */}
            <div className="toggle-input-para border border-[#171f36] p-[20px]">
              <div className="two-fa-section flex justify-between items-center mb-[10px]">
                <p className="text-[12px] font-[700] mb-[5px]" id="twoFAStatus">
                  2FA Authentication {twoFAEnabled ? "Enabled" : "Disabled"}
                </p>
                <button
                  onClick={handleToggle2FA}
                  className="p-[10px_12px] bg-[#1abc9c] text-white rounded-[4px] text-[0.85rem] cursor-pointer hover:bg-[#17a78a]"
                  aria-pressed={twoFAEnabled}
                  aria-describedby="twoFADesc"
                >
                  {twoFAEnabled ? "Disable 2FA" : "Enable 2FA"}
                </button>
              </div>
              <p className="text-[12px] font-[500] mb-[5px]" id="twoFADesc">
                Secure your account with 2FA security. When activated, you will
                need to enter not only your password, but also a special code
                using your mobile device.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "activity" && (
        <div className="account-setting shadow-[3px_4px_8px_rgba(0,0,0,0.6)] p-[20px] bg-black/5 dark:bg-white/5">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="section-header mb-[1rem] text-[1.2rem] font-[500]">
                Activity Logs
              </h2>
              <p className="text-[12px] font-[500] mb-[5px]">
                Here is your last 20 login activities log.
              </p>
            </div>
            <div>
              <button
                onClick={handleClearLogs}
                className="mb-[10px] bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 py-[8px] px-[12px] rounded-[6px] cursor-pointer text-black-700 dark:text-[#94a3b8] text-[12px] transition ease-in-out duration-200 hover:bg-blue-600 hover:text-white hover:scale-105 font-[500]"
              >
                Clear log
              </button>
            </div>
          </div>

          <div className="table-wrapper">
            <table className="activity-log-table w-full border-collapse table-fixed text-[14px]">
              <thead className="bg-transparent">
                <tr>
                  <th
                    scope="col"
                    className="px-[5px] py-[10px] text-center border-b border-[#ddd] text-white w-[130px] bg-[#0A0F1C]"
                  >
                    Browser
                  </th>
                  <th
                    scope="col"
                    className="px-[5px] py-[10px] text-center border-b border-[#ddd] text-white w-[130px] bg-[#0A0F1C]"
                  >
                    IP
                  </th>
                  <th
                    scope="col"
                    className="px-[5px] py-[10px] text-center border-b border-[#ddd] text-white w-[130px] bg-[#0A0F1C]"
                  >
                    Time
                  </th>
                </tr>
              </thead>
              <tbody>
                {activityLogs.map((log: any, index) => (
                  <tr key={index} className="hover:bg-[#0A0F1C]">
                    <td className="px-[5px] py-[10px] text-center border-b border-[#ddd] text-white text-[12px] w-[130px]">
                      {log.browser}
                    </td>
                    <td className="px-[5px] py-[10px] text-center border-b border-[#ddd] text-white text-[12px] w-[130px]">
                      {log.ip}
                    </td>
                    <td className="px-[5px] py-[10px] text-center border-b border-[#ddd] text-white text-[12px] w-[130px] font-bold text-[#007b5e]">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
