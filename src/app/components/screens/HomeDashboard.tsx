import { useNavigate } from "react-router";
import {
  Sparkles, Scan, TrendingUp, CloudRain,
  ShoppingBag, Mic, Calendar, Bell,
  MapPin, User
} from "lucide-react";

const features = [
  {
    title: "Crop Recommendation",
    description: "AI suggests best crops",
    icon: Sparkles,
    path: "/app/crop-recommendation",
    color: "bg-gradient-to-br from-emerald-500 to-teal-600",
  },
  {
    title: "Disease Detection",
    description: "Scan plant diseases",
    icon: Scan,
    path: "/app/disease-detection",
    color: "bg-gradient-to-br from-red-500 to-pink-600",
  },
  {
    title: "Yield Prediction",
    description: "Estimate your harvest",
    icon: TrendingUp,
    path: "/app/yield-prediction",
    color: "bg-gradient-to-br from-blue-500 to-indigo-600",
  },
  {
    title: "Weather",
    description: "7-day forecast & alerts",
    icon: CloudRain,
    path: "/app/weather",
    color: "bg-gradient-to-br from-sky-500 to-blue-600",
  },
  {
    title: "Market Prices",
    description: "Live mandi rates",
    icon: ShoppingBag,
    path: "/app/market",
    color: "bg-gradient-to-br from-amber-500 to-orange-600",
  },
  {
    title: "Voice Assistant",
    description: "Ask in your language",
    icon: Mic,
    path: "/app/voice-assistant",
    color: "bg-gradient-to-br from-purple-500 to-violet-600",
  },
  {
    title: "Crop Calendar",
    description: "Sowing & harvest times",
    icon: Calendar,
    path: "/app/crop-calendar",
    color: "bg-gradient-to-br from-green-500 to-emerald-600",
  },
  {
    title: "Nearby Stores",
    description: "Find agro suppliers",
    icon: MapPin,
    path: "/app/nearby-agro",
    color: "bg-gradient-to-br from-teal-500 to-cyan-600",
  },
];

export function HomeDashboard() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("user_name") || "Farmer";

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2E7D32] to-[#1B5E20] pb-6">
      <div className="bg-[#2E7D32] text-white p-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-white/80">Namaste,</p>
              <p className="font-bold text-lg">{userName}</p>
            </div>
          </div>
          <button
            onClick={() => navigate("/app/notifications")}
            className="relative w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </div>

        <h1 className="text-2xl font-bold mb-2">Smart Farming Tools</h1>
        <p className="text-white/90">Choose a feature to get started</p>
      </div>

      <div className="px-4 -mt-4">
        <div className="grid grid-cols-2 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <button
                key={feature.path}
                onClick={() => navigate(feature.path)}
                className="bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all active:scale-95 text-left"
              >
                <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-4 shadow-md`}>
                  <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                </div>
                <h3 className="font-bold text-gray-900 mb-1 text-base">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-6 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-6 shadow-lg">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-white/90 text-sm mb-1">Quick Tip</p>
              <p className="text-white font-semibold mb-3">Use Voice Assistant for hands-free farming advice!</p>
              <button
                onClick={() => navigate("/app/voice-assistant")}
                className="px-5 py-2 bg-white text-orange-600 rounded-full font-medium text-sm shadow-md"
              >
                Try Now
              </button>
            </div>
            <Mic className="w-10 h-10 text-white/80" />
          </div>
        </div>
      </div>
    </div>
  );
}
