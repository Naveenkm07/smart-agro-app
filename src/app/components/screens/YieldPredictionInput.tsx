import { useState } from "react";
import { useNavigate } from "react-router";
import { TrendingUp, Sprout, MapPin, Calendar, ArrowRight } from "lucide-react";
import { LoadingSpinner } from "../shared/LoadingSpinner";

export function YieldPredictionInput() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    crop: "",
    landSize: "",
    sowingDate: "",
    fertilizer: "",
    irrigation: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    localStorage.setItem("yield_prediction_input", JSON.stringify(formData));

    setTimeout(() => {
      navigate("/app/yield-prediction/result");
    }, 2500);
  };

  const isValid = formData.crop && formData.landSize && formData.sowingDate && formData.fertilizer && formData.irrigation;

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <LoadingSpinner message="Predicting yield using AI models..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 pb-12">
        <button onClick={() => navigate("/app")} className="mb-6 text-white/80 hover:text-white">
          ← Back
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <TrendingUp className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Yield Prediction</h1>
        </div>
        <p className="text-white/90">Estimate your expected harvest</p>
      </div>

      <form onSubmit={handleSubmit} className="px-4 -mt-6 pb-8">
        <div className="bg-white rounded-2xl p-6 shadow-md space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Sprout className="w-4 h-4 inline mr-1" />
              Select Crop
            </label>
            <select
              value={formData.crop}
              onChange={(e) => setFormData({ ...formData, crop: e.target.value })}
              className="w-full px-4 py-4 text-base border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none bg-white"
            >
              <option value="">Choose crop</option>
              <option value="rice">Rice (ಭತ್ತ)</option>
              <option value="wheat">Wheat (ಗೋಧಿ)</option>
              <option value="cotton">Cotton (ಹತ್ತಿ)</option>
              <option value="sugarcane">Sugarcane (ಕಬ್ಬು)</option>
              <option value="maize">Maize (ಜೋಳ)</option>
              <option value="pulses">Pulses (ದಾಲಗಳು)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4 inline mr-1" />
              Land Size (acres)
            </label>
            <input
              type="number"
              value={formData.landSize}
              onChange={(e) => setFormData({ ...formData, landSize: e.target.value })}
              placeholder="e.g., 5"
              className="w-full px-4 py-4 text-base border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-1" />
              Sowing Date
            </label>
            <input
              type="date"
              value={formData.sowingDate}
              onChange={(e) => setFormData({ ...formData, sowingDate: e.target.value })}
              className="w-full px-4 py-4 text-base border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fertilizer Usage
            </label>
            <select
              value={formData.fertilizer}
              onChange={(e) => setFormData({ ...formData, fertilizer: e.target.value })}
              className="w-full px-4 py-4 text-base border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none bg-white"
            >
              <option value="">Select usage level</option>
              <option value="low">Low (Minimal)</option>
              <option value="medium">Medium (Recommended)</option>
              <option value="high">High (Intensive)</option>
              <option value="organic">Organic Only</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Irrigation Method
            </label>
            <select
              value={formData.irrigation}
              onChange={(e) => setFormData({ ...formData, irrigation: e.target.value })}
              className="w-full px-4 py-4 text-base border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none bg-white"
            >
              <option value="">Select method</option>
              <option value="rain">Rain-fed</option>
              <option value="flood">Flood Irrigation</option>
              <option value="drip">Drip Irrigation</option>
              <option value="sprinkler">Sprinkler System</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={!isValid}
          className="mt-6 w-full py-4 bg-[#2E7D32] text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg hover:bg-[#1B5E20] transition-colors"
        >
          Predict Yield
          <ArrowRight className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}
