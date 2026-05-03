import { useState } from "react";
import { useNavigate } from "react-router";
import { Sparkles, Droplets, Wind, Thermometer, ArrowRight } from "lucide-react";
import { LoadingSpinner } from "../shared/LoadingSpinner";

export function CropRecommendationInput() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    soilType: "",
    rainfall: "",
    temperature: "",
    humidity: "",
    season: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    localStorage.setItem("crop_recommendation_input", JSON.stringify(formData));

    setTimeout(() => {
      navigate("/app/crop-recommendation/result");
    }, 2500);
  };

  const isValid = formData.soilType && formData.rainfall && formData.temperature && formData.humidity && formData.season;

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <LoadingSpinner message="Analyzing soil and climate data..." />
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
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Crop Recommendation</h1>
        </div>
        <p className="text-white/90">AI-powered suggestions for your farm</p>
      </div>

      <form onSubmit={handleSubmit} className="px-4 -mt-6 pb-8">
        <div className="bg-white rounded-2xl p-6 shadow-md space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Soil Type
            </label>
            <select
              value={formData.soilType}
              onChange={(e) => setFormData({ ...formData, soilType: e.target.value })}
              className="w-full px-4 py-4 text-base border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none bg-white"
            >
              <option value="">Select soil type</option>
              <option value="black">Black Soil</option>
              <option value="red">Red Soil</option>
              <option value="alluvial">Alluvial Soil</option>
              <option value="clay">Clay Soil</option>
              <option value="sandy">Sandy Soil</option>
              <option value="loamy">Loamy Soil</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Droplets className="w-4 h-4 inline mr-1" />
              Average Rainfall (mm)
            </label>
            <input
              type="number"
              value={formData.rainfall}
              onChange={(e) => setFormData({ ...formData, rainfall: e.target.value })}
              placeholder="e.g., 800"
              className="w-full px-4 py-4 text-base border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Thermometer className="w-4 h-4 inline mr-1" />
              Average Temperature (°C)
            </label>
            <input
              type="number"
              value={formData.temperature}
              onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
              placeholder="e.g., 28"
              className="w-full px-4 py-4 text-base border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Wind className="w-4 h-4 inline mr-1" />
              Average Humidity (%)
            </label>
            <input
              type="number"
              value={formData.humidity}
              onChange={(e) => setFormData({ ...formData, humidity: e.target.value })}
              placeholder="e.g., 65"
              className="w-full px-4 py-4 text-base border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Season
            </label>
            <select
              value={formData.season}
              onChange={(e) => setFormData({ ...formData, season: e.target.value })}
              className="w-full px-4 py-4 text-base border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none bg-white"
            >
              <option value="">Select season</option>
              <option value="kharif">Kharif (Monsoon)</option>
              <option value="rabi">Rabi (Winter)</option>
              <option value="zaid">Zaid (Summer)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={!isValid}
          className="mt-6 w-full py-4 bg-[#2E7D32] text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg hover:bg-[#1B5E20] transition-colors"
        >
          Get AI Recommendations
          <ArrowRight className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}
