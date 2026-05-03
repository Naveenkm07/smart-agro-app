import { useNavigate } from "react-router";
import { Settings, Globe, Bell, Download, Moon, HelpCircle, Shield, ChevronRight } from "lucide-react";

export function SettingsScreen() {
  const navigate = useNavigate();

  const sections = [
    {
      title: "General",
      items: [
        { icon: Globe, label: "Language", value: "English", path: "/language" },
        { icon: Moon, label: "Dark Mode", value: "Off", toggle: true },
      ],
    },
    {
      title: "Notifications",
      items: [
        { icon: Bell, label: "Weather Alerts", value: "On", toggle: true },
        { icon: Bell, label: "Market Updates", value: "On", toggle: true },
        { icon: Bell, label: "Crop Reminders", value: "On", toggle: true },
      ],
    },
    {
      title: "Data & Storage",
      items: [
        { icon: Download, label: "Offline Mode", value: "Enabled", path: "/app/offline" },
        { icon: Download, label: "Clear Cache", value: "2.4 MB", action: true },
      ],
    },
    {
      title: "About",
      items: [
        { icon: HelpCircle, label: "Help & Support", path: "/app/help" },
        { icon: Shield, label: "Privacy Policy", external: true },
        { icon: Settings, label: "Terms of Service", external: true },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white p-6 pb-12">
        <button onClick={() => navigate("/app/profile")} className="mb-6 text-white/80 hover:text-white">
          ← Back
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Settings className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Settings</h1>
        </div>
        <p className="text-white/90">Customize your app experience</p>
      </div>

      <div className="px-4 -mt-6 pb-8 space-y-6">
        {sections.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3 px-2">
              {section.title}
            </h3>
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <button
                    key={itemIndex}
                    onClick={() => item.path && navigate(item.path)}
                    className={`w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors ${
                      itemIndex !== section.items.length - 1 ? "border-b border-gray-100" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-gray-600" />
                      <span className="font-medium text-gray-900">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.toggle ? (
                        <div
                          className={`w-12 h-6 rounded-full transition-colors ${
                            item.value === "On" ? "bg-[#2E7D32]" : "bg-gray-300"
                          }`}
                        >
                          <div
                            className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform mt-0.5 ${
                              item.value === "On" ? "translate-x-6" : "translate-x-0.5"
                            }`}
                          />
                        </div>
                      ) : item.value ? (
                        <span className="text-sm text-gray-500">{item.value}</span>
                      ) : null}
                      {(item.path || item.action || item.external) && (
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="bg-white rounded-2xl p-6 shadow-md text-center">
          <p className="text-sm text-gray-600 mb-1">KrushikaDhara</p>
          <p className="text-xs text-gray-500">Version 1.0.0</p>
          <p className="text-xs text-gray-400 mt-2">Made with ❤️ for farmers</p>
        </div>
      </div>
    </div>
  );
}
