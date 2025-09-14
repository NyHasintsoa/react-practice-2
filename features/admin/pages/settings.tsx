import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  ProfileTab,
  SettingsTab,
  PaymentTab,
  PasswordTab,
} from "@/features/admin/components/settings";
import {
  CreditCardIcon,
  LockIcon,
  LucideSettings,
  UserIcon,
} from "lucide-react";
import type { SettingsTabs } from "@/features/admin/types";

function Settings() {
  const [activeTab, setActiveTab] = useState("profile");

  const tabs: SettingsTabs[] = [
    { name: "Profile", icon: UserIcon, tabName: "profile" },
    { name: "Password", icon: LockIcon, tabName: "password" },
    { name: "Settings", icon: LucideSettings, tabName: "settings" },
    { name: "Payment Details", icon: CreditCardIcon, tabName: "payment" },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "profile":
        return <ProfileTab />;
      case "settings":
        return <SettingsTab />;
      case "payment":
        return <PaymentTab />;
      case "password":
        return <PasswordTab />;
      default:
        return <ProfileTab />;
    }
  };

  return (
    <div className="bg-base-300 min-h-screen rounded-2xl">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-base-100 rounded-lg shadow-md p-4 mb-5">
          <div className="flex flex-col md:flex-row justify-center gap:0 md:gap-5">
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`btn justify-start ${activeTab === tab.tabName ? "btn-primary" : "btn-ghost"}`}
                onClick={() => setActiveTab(tab.tabName)}
              >
                <tab.icon size={20} />
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Main Content */}
          <div className="w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {renderTabContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
