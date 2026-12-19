"use client";

import { FiUser, FiLock } from "react-icons/fi";

const tabs = [
  {
    name: "Profile",
    label: "Edit Profile",
    icon: FiUser,
  },
  {
    name: "Password",
    label: "Change Password",
    icon: FiLock,
  },
];

export default function SettingsTabs({
  activeTab,
  onTabChange,
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 p-3 sm:gap-4">

      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = activeTab === tab.name;

        return (
          <button
            key={tab.name}
            type="button"
            aria-pressed={active}
            onClick={() => onTabChange(tab.name)}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl px-3 py-3 text-xs font-semibold transition-all sm:px-5 sm:text-sm ${
              active
                ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md"
                : "text-slate-500 hover:bg-slate-50 hover:text-violet-600"
            }`}
          >
            <Icon className="shrink-0 text-[18px]" />

            {tab.label}

          </button>
        );
      })}

    </div>
  );
}