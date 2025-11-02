import { cn } from "@/libs/utils";
import { Monitor, Moon, Sun } from "lucide-react";
import type { ThemeTabs } from "@/features/admin/types";
import { useTheme } from "@/hooks/useTheme";

const SettingsTab = () => {
  const { theme, updateTheme } = useTheme();

  const themeTabs: ThemeTabs[] = [
    { value: "light", icon: Sun, label: "Light" },
    { value: "dark", icon: Moon, label: "Dark" },
    { value: "system", icon: Monitor, label: "System" },
  ];

  return (
    <>
      <div className="card bg-base-100 rounded-lg shadow-md p-6">
        <h3 className="text-2xl font-bold">Appearance Settings</h3>

        <div className="card-body">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Dark Theme</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Switch between light and dark themes
              </p>
            </div>

            <div className="inline-flex gap-1 rounded-lg bg-base-200">
              {themeTabs.map((tabs) => (
                <button
                  onClick={() => updateTheme(tabs.value)}
                  key={tabs.value}
                  className={cn(
                    "flex items-center rounded-md px-3.5 py-1.5 transition-colors cursor-pointer",
                    theme === tabs.value
                      ? "shadow-xs bg-primary"
                      : "bg-primary/20",
                  )}
                >
                  <tabs.icon size={24} className="-ml-1 h-4 w-4" />
                  <span className="ml-1.5 text-sm">{tabs.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 rounded-lg shadow-md p-6 mt-5">
        <h3 className="text-2xl font-bold mb-4">Notification Settings</h3>

        <div className="card-body">
          <div className="space-y-4">
            <div className="form-control">
              <label className="cursor-pointer label justify-start">
                <input
                  type="checkbox"
                  className="toggle toggle-primary mr-3"
                  defaultChecked
                />
                <span className="label-text">Email Notifications</span>
              </label>
            </div>
            <div className="form-control">
              <label className="cursor-pointer label justify-start">
                <input
                  type="checkbox"
                  className="toggle toggle-primary mr-3"
                  defaultChecked
                />
                <span className="label-text">Push Notifications</span>
              </label>
            </div>
            <div className="form-control">
              <label className="cursor-pointer label justify-start">
                <input type="checkbox" className="toggle toggle-primary mr-3" />
                <span className="label-text">SMS Notifications</span>
              </label>
            </div>
            <div className="form-control">
              <label className="cursor-pointer label justify-start">
                <input
                  type="checkbox"
                  className="toggle toggle-primary mr-3"
                  defaultChecked
                />
                <span className="label-text">Marketing Emails</span>
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button className="btn btn-primary">Save Settings</button>
        </div>
      </div>
    </>
  );
};

export default SettingsTab;
