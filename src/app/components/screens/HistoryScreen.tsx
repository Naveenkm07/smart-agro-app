import { useNavigate } from "react-router";
import { History, Sparkles, Scan, TrendingUp, Calendar, ChevronRight } from "lucide-react";
import { EmptyState } from "../shared/EmptyState";

const historyItems = [
  {
    type: "crop-recommendation",
    title: "Crop Recommendation",
    subtitle: "Rice, Cotton, Sugarcane",
    date: "2 days ago",
    icon: Sparkles,
    color: "bg-emerald-100 text-emerald-600",
    path: "/app/crop-recommendation/result",
  },
  {
    type: "disease-detection",
    title: "Disease Detection",
    subtitle: "Early Blight detected",
    date: "5 days ago",
    icon: Scan,
    color: "bg-red-100 text-red-600",
    path: "/app/disease-detection/result",
  },
  {
    type: "yield-prediction",
    title: "Yield Prediction",
    subtitle: "4.8 tons/acre predicted",
    date: "1 week ago",
    icon: TrendingUp,
    color: "bg-blue-100 text-blue-600",
    path: "/app/yield-prediction/result",
  },
  {
    type: "crop-recommendation",
    title: "Crop Recommendation",
    subtitle: "Wheat, Maize, Pulses",
    date: "2 weeks ago",
    icon: Sparkles,
    color: "bg-emerald-100 text-emerald-600",
    path: "/app/crop-recommendation/result",
  },
];

export function HistoryScreen() {
  const navigate = useNavigate();

  if (historyItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <div className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white p-6">
          <button onClick={() => navigate("/app")} className="mb-6 text-white/80 hover:text-white">
            ← Back
          </button>
          <h1 className="text-2xl font-bold">History</h1>
        </div>
        <EmptyState
          icon={<History className="w-12 h-12" />}
          title="No History Yet"
          description="Your AI queries and predictions will appear here"
          action={
            <button
              onClick={() => navigate("/app")}
              className="px-6 py-3 bg-[#2E7D32] text-white rounded-full font-medium"
            >
              Explore Features
            </button>
          }
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white p-6 pb-12">
        <button onClick={() => navigate("/app")} className="mb-6 text-white/80 hover:text-white">
          ← Back
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <History className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">My History</h1>
        </div>
        <p className="text-white/90">Your past AI queries and predictions</p>
      </div>

      <div className="px-4 -mt-6 pb-8 space-y-3">
        {historyItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className="w-full bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-shadow text-left"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600 mb-2 truncate">{item.subtitle}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    <span>{item.date}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
              </div>
            </button>
          );
        })}

        <div className="bg-blue-50 rounded-2xl p-5 border border-blue-200 text-center">
          <p className="text-sm text-blue-800">
            📊 You've used AI features <span className="font-bold">{historyItems.length} times</span> this month
          </p>
        </div>
      </div>
    </div>
  );
}
