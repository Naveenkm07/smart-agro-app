import { useNavigate } from "react-router";
import { Download, CloudOff, CheckCircle, Calendar, Sprout, TrendingUp } from "lucide-react";

const cachedData = [
  {
    title: "Crop Calendar",
    description: "Sowing and harvest timelines",
    size: "450 KB",
    icon: Calendar,
    available: true,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Last Crop Recommendation",
    description: "Rice, Cotton, Sugarcane",
    size: "180 KB",
    icon: Sprout,
    available: true,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "Saved Market Prices",
    description: "Last updated 2 hours ago",
    size: "320 KB",
    icon: TrendingUp,
    available: true,
    color: "bg-amber-100 text-amber-600",
  },
];

export function OfflineMode() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white p-6 pb-12">
        <button onClick={() => navigate("/app/settings")} className="mb-6 text-white/80 hover:text-white">
          ← Back
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <CloudOff className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Offline Mode</h1>
        </div>
        <p className="text-white/90">Access key features without internet</p>
      </div>

      <div className="px-4 -mt-6 pb-8 space-y-6">
        <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Download className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-blue-900 mb-2">How Offline Mode Works</h3>
              <p className="text-sm text-blue-800 leading-relaxed">
                When connected to internet, the app automatically saves important data locally. You can access
                this cached data even when offline. Some features like live weather and AI predictions require
                an internet connection.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3 px-2">
            Available Offline
          </h3>
          <div className="space-y-3">
            {cachedData.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-5 shadow-md">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-bold text-gray-900">{item.title}</p>
                          <p className="text-sm text-gray-600">{item.description}</p>
                        </div>
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      </div>
                      <p className="text-xs text-gray-500">Cached: {item.size}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h3 className="font-bold text-gray-900 mb-4">Storage Usage</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Cached Data</span>
                <span className="text-sm font-bold text-gray-900">950 KB / 10 MB</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-[#2E7D32] h-2 rounded-full" style={{ width: "9.5%" }} />
              </div>
            </div>
            <button className="w-full py-3 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-colors">
              Clear All Cached Data
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-md">
          <h3 className="font-bold mb-2">💡 Offline Tips</h3>
          <ul className="text-sm text-white/90 space-y-1">
            <li>• Download crop calendars before going to the field</li>
            <li>• Save important recommendations for offline reference</li>
            <li>• Connect to internet periodically for latest updates</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
