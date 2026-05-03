import { useState } from "react";
import { useNavigate } from "react-router";
import { User, MapPin, Sprout, ChevronRight } from "lucide-react";

export function ProfileSetup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    landSize: "",
    cropType: "",
  });

  const handleContinue = () => {
    if (step === 1 && formData.name && formData.location) {
      setStep(2);
    } else if (step === 2 && formData.landSize && formData.cropType) {
      localStorage.setItem("user_name", formData.name);
      localStorage.setItem("user_profile", JSON.stringify(formData));
      navigate("/app");
    }
  };

  const isStep1Valid = formData.name && formData.location;
  const isStep2Valid = formData.landSize && formData.cropType;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className={`flex-1 h-2 rounded-full ${step >= 1 ? 'bg-[#2E7D32]' : 'bg-gray-200'}`} />
          <div className={`flex-1 h-2 rounded-full ${step >= 2 ? 'bg-[#2E7D32]' : 'bg-gray-200'}`} />
        </div>

        {step === 1 ? (
          <div>
            <div className="inline-flex p-4 bg-[#2E7D32]/10 rounded-full mb-6">
              <User className="w-10 h-10 text-[#2E7D32]" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Tell us about you</h1>
            <p className="text-gray-600 mb-8">Help us personalize your experience</p>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Location (District/Village)
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g., Belgaum, Karnataka"
                  className="w-full px-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none"
                />
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="inline-flex p-4 bg-[#2E7D32]/10 rounded-full mb-6">
              <Sprout className="w-10 h-10 text-[#2E7D32]" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Farm Details</h1>
            <p className="text-gray-600 mb-8">This helps us give better recommendations</p>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Land Size (in acres)
                </label>
                <input
                  type="number"
                  value={formData.landSize}
                  onChange={(e) => setFormData({ ...formData, landSize: e.target.value })}
                  placeholder="e.g., 5"
                  className="w-full px-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current/Preferred Crop
                </label>
                <select
                  value={formData.cropType}
                  onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
                  className="w-full px-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none bg-white"
                >
                  <option value="">Select crop type</option>
                  <option value="rice">Rice (ಭತ್ತ)</option>
                  <option value="wheat">Wheat (ಗೋಧಿ)</option>
                  <option value="cotton">Cotton (ಹತ್ತಿ)</option>
                  <option value="sugarcane">Sugarcane (ಕಬ್ಬು)</option>
                  <option value="vegetables">Vegetables (ತರಕಾರಿಗಳು)</option>
                  <option value="fruits">Fruits (ಹಣ್ಣುಗಳು)</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-auto p-6">
        <button
          onClick={handleContinue}
          disabled={step === 1 ? !isStep1Valid : !isStep2Valid}
          className="w-full py-4 bg-[#2E7D32] text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg hover:bg-[#1B5E20] transition-colors"
        >
          {step === 2 ? "Complete Setup" : "Continue"}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
