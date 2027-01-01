import { useState, useEffect, useCallback } from "react";
import { BsBellFill, BsCheckLg } from "react-icons/bs";
import axiosInstance from "../../api/axiosInstance";
import useAuth from "../../hooks/useAuth";

const PREFS = [
  {
    key: "interviewReminder24h",
    label: "24-hour interview reminder",
    description: "Get an email the day before your scheduled interview",
  },
  {
    key: "interviewReminder1h",
    label: "1-hour interview reminder",
    description: "Get an email one hour before your scheduled interview",
  },
  {
    key: "emailOnStatusChange",
    label: "Application status updates",
    description: "Receive email notifications when you update an application status",
  },
];

const Toggle = ({ checked, onChange, disabled }) => (
  <div className="flex items-center gap-2.5">
    <span
      className={`text-[11px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider transition-colors ${
        checked
          ? "bg-teal-500/20 text-teal-300 border border-teal-500/30"
          : "bg-[#20232a] text-gray-400 border border-gray-700"
      }`}
    >
      {checked ? "ON" : "OFF"}
    </span>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      disabled={disabled}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500/50 disabled:opacity-50 disabled:cursor-not-allowed
        ${checked ? "bg-teal-600 border-teal-600" : "bg-[#20232a] border-gray-600"}`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-md transform transition-transform duration-200
          ${checked ? "translate-x-5" : "translate-x-0"}`}
      />
    </button>
  </div>
);

const NotificationPreferences = () => {
  const { user, login } = useAuth();
  const [prefs, setPrefs]     = useState({ emailOnStatusChange: true, interviewReminder24h: true, interviewReminder1h: true });
  const [saving, setSaving]   = useState(null); // key of the pref being saved
  const [saved, setSaved]     = useState(null); // key of recently saved pref
  const [error, setError]     = useState("");

  // Hydrate from user context
  useEffect(() => {
    if (user?.notifications) {
      setPrefs(user.notifications);
    }
  }, [user]);

  const handleToggle = useCallback(async (key, value) => {
    setError("");
    // Optimistic update
    setPrefs((prev) => ({ ...prev, [key]: value }));
    setSaving(key);

    try {
      const res = await axiosInstance.patch("/auth/me/notifications", { [key]: value });
      // Update auth context so the change persists across the session
      if (user) {
        login({ user: { ...user, notifications: res.data.data }, token: localStorage.getItem("token") });
      }
      setSaved(key);
      setTimeout(() => setSaved(null), 2000);
    } catch {
      // Rollback on error
      setPrefs((prev) => ({ ...prev, [key]: !value }));
      setError("Failed to save preference. Please try again.");
    } finally {
      setSaving(null);
    }
  }, [user, login]);

  return (
    <div className="bg-[#16181d] border border-[#2a2d35] rounded-2xl overflow-hidden shadow-sm">
      <div className="px-5 py-4 border-b border-[#2a2d35] flex items-center gap-2">
        <BsBellFill className="text-teal-500 text-sm" />
        <p className="text-sm font-semibold text-gray-100">Email Notifications</p>
      </div>

      <div className="divide-y divide-[#2a2d35]">
        {PREFS.map(({ key, label, description }) => (
          <div key={key} className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-100">{label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{description}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {saved === key && (
                <span className="flex items-center gap-1 text-xs text-emerald-400">
                  <BsCheckLg />
                  Saved
                </span>
              )}
              <Toggle
                checked={prefs[key] ?? true}
                onChange={(val) => handleToggle(key, val)}
                disabled={saving === key}
              />
            </div>
          </div>
        ))}
      </div>

      {error && (
        <div className="px-5 py-3 bg-red-900/20 border-t border-red-500/30">
          <p className="text-xs text-red-400">{error}</p>
        </div>
      )}
    </div>
  );
};

export default NotificationPreferences;
