import { useState } from "react";
import { BsGearFill, BsBellFill, BsShieldFill, BsGlobe, BsArrowRight, BsChevronRight } from "react-icons/bs";
import { Link } from "react-router-dom";
import PageContainer from "../../components/layout/PageContainer";
import ChangePasswordForm from "../../components/settings/ChangePasswordForm";
import NotificationPreferences from "../../components/settings/NotificationPreferences";
import AppPreferences from "../../components/settings/AppPreferences";

const SettingsPage = () => {
  const [showSecurity, setShowSecurity] = useState(false);

  return (
    <PageContainer>
      <div className="mb-6">
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-gray-100 mb-1">
          Settings
        </h1>
        <p className="text-sm sm:text-lg text-gray-400">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="space-y-8">
        {/* Security Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <BsShieldFill className="text-teal-500" />
            <h2 className="text-xl font-bold text-gray-100">Security</h2>
          </div>
          
          {!showSecurity ? (
            <button
              onClick={() => setShowSecurity(true)}
              className="w-full flex items-center justify-between px-5 py-4 rounded-2xl bg-[#16181d] border border-[#2a2d35] hover:bg-[#20232a] transition-all group"
            >
              <div className="text-left">
                <p className="text-sm font-semibold text-gray-100">Change Password</p>
                <p className="text-xs text-gray-500 mt-0.5">Update your password to keep your account secure</p>
              </div>
              <BsChevronRight className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
            </button>
          ) : (
            <div>
              <ChangePasswordForm />
              <button
                onClick={() => setShowSecurity(false)}
                className="mt-3 text-sm text-gray-500 hover:text-gray-300 transition-colors"
              >
                ← Hide
              </button>
            </div>
          )}
        </div>

        {/* Notifications Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <BsBellFill className="text-teal-500" />
            <h2 className="text-xl font-bold text-gray-100">Notifications</h2>
          </div>
          <NotificationPreferences />
        </div>

        {/* Preferences Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <BsGearFill className="text-teal-500" />
            <h2 className="text-xl font-bold text-gray-100">Preferences</h2>
          </div>
          <AppPreferences />
        </div>

        {/* Privacy */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <BsGlobe className="text-teal-500" />
            <h2 className="text-xl font-bold text-gray-100">Privacy &amp; Legal</h2>
          </div>
          <div className="bg-[#16181d] border border-[#2a2d35] shadow-sm rounded-2xl p-6">
            <p className="text-gray-400 text-sm mb-5">
              Review our policies to understand how we handle your data.
            </p>
            <div className="space-y-3">
              <Link
                to="/privacy-policy"
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#20232a] hover:bg-[#16181d] border border-[#2a2d35] transition-all group"
              >
                <div>
                  <p className="text-sm font-semibold text-gray-100">Privacy Policy</p>
                  <p className="text-xs text-gray-500 mt-0.5">How we collect, store and use your data</p>
                </div>
                <BsArrowRight className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
              </Link>
              <Link
                to="/terms"
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#20232a] hover:bg-[#16181d] border border-[#2a2d35] transition-all group"
              >
                <div>
                  <p className="text-sm font-semibold text-gray-100">Terms of Service</p>
                  <p className="text-xs text-gray-500 mt-0.5">Rules and guidelines for using HireFlow</p>
                </div>
                <BsArrowRight className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
              </Link>
              <Link
                to="/about"
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#20232a] hover:bg-[#16181d] border border-[#2a2d35] transition-all group"
              >
                <div>
                  <p className="text-sm font-semibold text-gray-100">About HireFlow</p>
                  <p className="text-xs text-gray-500 mt-0.5">Our story, values and tech stack</p>
                </div>
                <BsArrowRight className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};

export default SettingsPage;
