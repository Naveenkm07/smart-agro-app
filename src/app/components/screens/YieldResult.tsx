import { useNavigate } from "react-router";
import { TrendingUp, BarChart3, Calendar, DollarSign, ArrowUp, ArrowDown, Minus } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const chartData = [
  { month: "Jun", yield: 20 },
  { month: "Jul", yield: 45 },
  { month: "Aug", yield: 70 },
  { month: "Sep", yield: 85 },
  { month: "Oct", yield: 100 },
];

const comparisons = [
  { label: "Your Expected Yield", value: "4.8 tons", change: 0, icon: Minus },
  { label: "District Average", value: "4.2 tons", change: 14, icon: ArrowUp },
  { label: "Last Season", value: "4.5 tons", change: 7, icon: ArrowUp },
];

export function YieldResult() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 pb-12">
        <button onClick={() => navigate("/app")} className="mb-6 text-white/80 hover:text-white">
          ← Back to Home
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Yield Prediction</h1>
            <p className="text-white/90 text-sm">AI-generated forecast</p>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-6 pb-8 space-y-4">
        <div className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] rounded-2xl p-6 shadow-lg text-white">
          <p className="text-white/80 mb-2">Expected Yield per Acre</p>
          <div className="flex items-baseline gap-2 mb-1">
            <h2 className="text-5xl font-bold">4.8</h2>
            <span className="text-2xl font-medium">tons</span>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <div className="px-3 py-1 bg-white/20 rounded-full flex items-center gap-1">
              <ArrowUp className="w-4 h-4" />
              <span className="text-sm font-bold">+12%</span>
            </div>
            <span className="text-sm text-white/80">vs. average</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Growth Timeline
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Bar dataKey="yield" fill="#2E7D32" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-gray-500 text-center mt-2">Expected growth progression (%)</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h3 className="font-bold text-gray-900 mb-4">Comparison</h3>
          <div className="space-y-3">
            {comparisons.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="text-sm text-gray-600">{item.label}</p>
                    <p className="text-lg font-bold text-gray-900">{item.value}</p>
                  </div>
                  {item.change !== 0 && (
                    <div
                      className={`flex items-center gap-1 px-3 py-1 rounded-full ${
                        item.change > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-bold">{item.change}%</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-amber-600" />
            Estimated Revenue
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-200">
              <p className="text-sm text-gray-600 mb-1">Total Production</p>
              <p className="text-2xl font-bold text-gray-900">24 tons</p>
              <p className="text-xs text-gray-500 mt-1">5 acres × 4.8 tons</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
              <p className="text-sm text-gray-600 mb-1">Expected Income</p>
              <p className="text-2xl font-bold text-gray-900">₹5.4L</p>
              <p className="text-xs text-gray-500 mt-1">@ ₹2,250/quintal</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 rounded-2xl p-5 border border-blue-200">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-blue-900 mb-1">Expected Harvest Date</p>
              <p className="text-2xl font-bold text-blue-900 mb-2">October 15, 2026</p>
              <p className="text-sm text-blue-800">Based on 120-day crop cycle from June 17</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl p-6 text-white shadow-md">
          <h3 className="font-bold mb-2">💡 Tips to Maximize Yield</h3>
          <ul className="text-sm text-white/90 space-y-1">
            <li>• Monitor weather alerts for optimal irrigation timing</li>
            <li>• Apply fertilizer at recommended intervals</li>
            <li>• Regular pest and disease inspection</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
