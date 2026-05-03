import { useNavigate } from "react-router";
import { Sparkles, TrendingUp, Calendar, DollarSign, CheckCircle } from "lucide-react";

const recommendations = [
  {
    crop: "Rice (ಭತ್ತ)",
    confidence: 92,
    season: "Kharif",
    duration: "120-150 days",
    expectedYield: "4-5 tons/acre",
    marketPrice: "₹2,000-2,500/quintal",
    tips: ["Ensure proper water management", "Use disease-resistant varieties", "Monitor for pests regularly"],
  },
  {
    crop: "Cotton (ಹತ್ತಿ)",
    confidence: 85,
    season: "Kharif",
    duration: "150-180 days",
    expectedYield: "8-10 quintals/acre",
    marketPrice: "₹6,000-7,000/quintal",
    tips: ["Good drainage is essential", "Regular pest monitoring required", "Maintain plant spacing"],
  },
  {
    crop: "Sugarcane (ಕಬ್ಬು)",
    confidence: 78,
    season: "Year-round",
    duration: "12-18 months",
    expectedYield: "40-50 tons/acre",
    marketPrice: "₹2,800-3,200/ton",
    tips: ["High water requirement", "Regular fertilization needed", "Good for this soil type"],
  },
];

export function CropRecommendationResult() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white p-6 pb-12">
        <button onClick={() => navigate("/app")} className="mb-6 text-white/80 hover:text-white">
          ← Back to Home
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">AI Recommendations</h1>
            <p className="text-white/90 text-sm">Top 3 crops for your farm</p>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-6 pb-8 space-y-4">
        {recommendations.map((rec, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-8 h-8 bg-[#2E7D32] text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900">{rec.crop}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#2E7D32] h-2 rounded-full"
                      style={{ width: `${rec.confidence}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-[#2E7D32]">{rec.confidence}%</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Confidence Score</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-blue-50 rounded-xl p-3">
                <Calendar className="w-4 h-4 text-blue-600 mb-1" />
                <p className="text-xs text-gray-600">Duration</p>
                <p className="font-semibold text-gray-900 text-sm">{rec.duration}</p>
              </div>
              <div className="bg-green-50 rounded-xl p-3">
                <TrendingUp className="w-4 h-4 text-green-600 mb-1" />
                <p className="text-xs text-gray-600">Yield</p>
                <p className="font-semibold text-gray-900 text-sm">{rec.expectedYield}</p>
              </div>
              <div className="bg-amber-50 rounded-xl p-3 col-span-2">
                <DollarSign className="w-4 h-4 text-amber-600 mb-1" />
                <p className="text-xs text-gray-600">Market Price</p>
                <p className="font-semibold text-gray-900 text-sm">{rec.marketPrice}</p>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Key Tips:</p>
              <ul className="space-y-2">
                {rec.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-[#2E7D32] mt-0.5 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}

        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-md">
          <h3 className="font-bold mb-2">Next Steps</h3>
          <p className="text-sm text-white/90 mb-4">
            View crop calendar for planting and harvest timelines
          </p>
          <button
            onClick={() => navigate("/app/crop-calendar")}
            className="px-5 py-2 bg-white text-emerald-600 rounded-full font-medium text-sm shadow-md"
          >
            View Calendar
          </button>
        </div>
      </div>
    </div>
  );
}
