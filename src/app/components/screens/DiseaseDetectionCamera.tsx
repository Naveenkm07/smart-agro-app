import { useNavigate } from "react-router";
import { Camera, Upload, Scan, Info } from "lucide-react";

export function DiseaseDetectionCamera() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-red-500 to-pink-600 text-white p-6 pb-12">
        <button onClick={() => navigate("/app")} className="mb-6 text-white/80 hover:text-white">
          ← Back
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Scan className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Disease Detection</h1>
        </div>
        <p className="text-white/90">Scan your plant for diseases</p>
      </div>

      <div className="px-4 -mt-6 pb-8">
        <div className="bg-white rounded-2xl p-6 shadow-md mb-4">
          <div className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center mb-6 overflow-hidden">
            <div className="text-center p-8">
              <Camera className="w-16 h-16 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">Camera Preview</p>
              <p className="text-sm text-gray-400 mt-2">Point camera at affected leaf</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigate("/app/disease-detection/upload")}
              className="py-4 bg-[#2E7D32] text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-[#1B5E20] transition-colors"
            >
              <Camera className="w-5 h-5" />
              Take Photo
            </button>
            <button
              onClick={() => navigate("/app/disease-detection/upload")}
              className="py-4 bg-gray-100 text-gray-700 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
            >
              <Upload className="w-5 h-5" />
              Upload
            </button>
          </div>
        </div>

        <div className="bg-blue-50 rounded-2xl p-5 border border-blue-200">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Info className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-blue-900 mb-2">Tips for Best Results</p>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Take photo in good lighting</li>
                <li>• Focus on affected area</li>
                <li>• Keep leaf centered in frame</li>
                <li>• Avoid blurry images</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-2xl p-5 shadow-md">
          <h3 className="font-bold text-gray-900 mb-3">Common Diseases We Detect</h3>
          <div className="grid grid-cols-2 gap-3">
            {["Leaf Blight", "Powdery Mildew", "Rust", "Bacterial Spot", "Anthracnose", "Leaf Curl"].map(
              (disease) => (
                <div key={disease} className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-sm font-medium text-gray-700">{disease}</p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
