"use client";

import { useState } from "react";

import SettingsTabs from "../SettingsTabs/SettingsTabs";
import ProfileSettings from "../ProfileSettings/ProfileSettings";
import ChangePasswordForm from "../ChangePasswordForm/ChangePasswordForm";

export default function SettingsView() {
  const [activeTab, setActiveTab] = useState("Profile");

  function handleTabChange(tab) {
    setActiveTab(tab);
  }

  return (
    <div className="min-h-full bg-[#F8FAFD] px-4 py-6 sm:px-6 lg:px-8">

      <div className="mx-auto w-full max-w-5xl">

        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
            Settings
          </h1>

          <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
            Manage your profile and account security.
          </p>
        </div>

        {/* Settings Container */}
        <div className="overflow-hidden rounded-[25px] border border-slate-200 bg-white shadow-sm">

          <SettingsTabs
            activeTab={activeTab}
            onTabChange={handleTabChange}
          />

          {/* Active Tab Content */}
          <div className="min-w-0 p-4 sm:p-6 lg:p-8">

            {activeTab === "Profile" && (
              <ProfileSettings />
            )}

            {activeTab === "Password" && (
              <ChangePasswordForm />
            )}

          </div>

        </div>

      </div>

    </div>
  );
}