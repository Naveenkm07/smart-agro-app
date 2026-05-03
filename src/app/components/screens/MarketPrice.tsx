import { useNavigate } from "react-router";
import { TrendingUp, TrendingDown, Minus, ShoppingBag, MapPin, Calendar } from "lucide-react";

const marketData = [
  { crop: "Rice (ಭತ್ತ)", price: "₹2,250", unit: "quintal", change: 5, trend: "up", mandi: "Belgaum APMC" },
  { crop: "Wheat (ಗೋಧಿ)", price: "₹2,100", unit: "quintal", change: -3, trend: "down", mandi: "Belgaum APMC" },
  { crop: "Cotton (ಹತ್ತಿ)", price: "₹6,500", unit: "quintal", change: 8, trend: "up", mandi: "Hubli APMC" },
  { crop: "Sugarcane (ಕಬ್ಬು)", price: "₹3,000", unit: "ton", change: 0, trend: "stable", mandi: "Belgaum APMC" },
  { crop: "Maize (ಜೋಳ)", price: "₹1,850", unit: "quintal", change: 2, trend: "up", mandi: "Belgaum APMC" },
  { crop: "Pulses (ದಾಲ)", price: "₹7,200", unit: "quintal", change: -5, trend: "down", mandi: "Hubli APMC" },
  { crop: "Tomato (ಟೊಮೇಟೊ)", price: "₹1,200", unit: "quintal", change: 12, trend: "up", mandi: "Belgaum APMC" },
  { crop: "Onion (ಈರುಳ್ಳಿ)", price: "₹800", unit: "quintal", change: -8, trend: "down", mandi: "Belgaum APMC" },
];

export function MarketPrice() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white p-6 pb-12">
        <button onClick={() => navigate("/app")} className="mb-6 text-white/80 hover:text-white">
          ← Back
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Market Prices</h1>
        </div>
        <p className="text-white/90 mb-4">Live mandi rates in your region</p>

        <div className="flex items-center gap-4 text-sm text-white/90">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>Updated: Today, 10:30 AM</span>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-6 pb-8 space-y-3">
        {marketData.map((item, index) => {
          const TrendIcon =
            item.trend === "up" ? TrendingUp : item.trend === "down" ? TrendingDown : Minus;

          return (
            <div key={index} className="bg-white rounded-2xl p-5 shadow-md">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-lg mb-1">{item.crop}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{item.mandi}</span>
                  </div>
                </div>
                <div
                  className={`px-3 py-1 rounded-full flex items-center gap-1 ${
                    item.trend === "up"
                      ? "bg-green-100 text-green-700"
                      : item.trend === "down"
                      ? "bg-red-100 text-red-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  <TrendIcon className="w-4 h-4" />
                  {item.change !== 0 && <span className="text-sm font-bold">{Math.abs(item.change)}%</span>}
                </div>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-[#2E7D32]">{item.price}</span>
                <span className="text-gray-600">/ {item.unit}</span>
              </div>

              {item.trend === "up" && item.change > 5 && (
                <div className="mt-3 px-3 py-2 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-green-800">
                    📈 Good time to sell! Price increased by {item.change}%
                  </p>
                </div>
              )}
              {item.trend === "down" && item.change < -5 && (
                <div className="mt-3 px-3 py-2 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="text-sm text-amber-800">
                    ⏳ Consider waiting. Price dropped by {Math.abs(item.change)}%
                  </p>
                </div>
              )}
            </div>
          );
        })}

        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-md">
          <h3 className="font-bold mb-2">💡 Market Insights</h3>
          <ul className="text-sm text-white/90 space-y-1">
            <li>• Tomato prices are rising due to low supply</li>
            <li>• Cotton demand is high in textile markets</li>
            <li>• Monsoon forecast may affect grain prices next month</li>
          </ul>
          <button
            onClick={() => navigate("/app/voice-assistant")}
            className="mt-4 px-5 py-2 bg-white text-blue-600 rounded-full font-medium text-sm shadow-md"
          >
            Get Personalized Advice
          </button>
        </div>
      </div>
    </div>
  );
}
