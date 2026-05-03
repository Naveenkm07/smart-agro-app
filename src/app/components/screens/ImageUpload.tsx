import { useState } from "react";
import { useNavigate } from "react-router";
import { Upload, Image as ImageIcon } from "lucide-react";
import { LoadingSpinner } from "../shared/LoadingSpinner";

export function ImageUpload() {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => {
      navigate("/app/disease-detection/result");
    }, 3000);
  };

  if (analyzing) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner message="Analyzing plant disease..." />
          <div className="mt-8 space-y-2 text-gray-600">
            <p className="text-sm">🔍 Scanning image...</p>
            <p className="text-sm">🧠 AI analyzing patterns...</p>
            <p className="text-sm">📊 Matching with database...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-red-500 to-pink-600 text-white p-6 pb-12">
        <button onClick={() => navigate("/app/disease-detection")} className="mb-6 text-white/80 hover:text-white">
          ← Back
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Upload className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Upload Image</h1>
        </div>
        <p className="text-white/90">Select a clear photo of the affected plant</p>
      </div>

      <div className="px-4 -mt-6 pb-8">
        <div className="bg-white rounded-2xl p-6 shadow-md">
          {selectedImage ? (
            <div className="space-y-4">
              <img
                src={selectedImage}
                alt="Selected plant"
                className="w-full aspect-square object-cover rounded-xl"
              />
              <div className="grid grid-cols-2 gap-3">
                <label className="py-3 bg-gray-100 text-gray-700 rounded-xl font-medium text-center cursor-pointer hover:bg-gray-200 transition-colors">
                  Change Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </label>
                <button
                  onClick={handleAnalyze}
                  className="py-3 bg-[#2E7D32] text-white rounded-xl font-bold hover:bg-[#1B5E20] transition-colors"
                >
                  Analyze Now
                </button>
              </div>
            </div>
          ) : (
            <label className="block cursor-pointer">
              <div className="aspect-square border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center hover:border-[#2E7D32] hover:bg-gray-50 transition-colors">
                <ImageIcon className="w-16 h-16 text-gray-400 mb-3" />
                <p className="font-medium text-gray-700">Tap to select image</p>
                <p className="text-sm text-gray-500 mt-1">or drag and drop here</p>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </label>
          )}
        </div>

        <div className="mt-6 bg-amber-50 rounded-2xl p-5 border border-amber-200">
          <p className="font-medium text-amber-900 mb-2">📸 Photo Guidelines</p>
          <ul className="text-sm text-amber-800 space-y-1">
            <li>✓ Focus on the diseased part</li>
            <li>✓ Use natural daylight</li>
            <li>✓ Avoid shadows and blur</li>
            <li>✓ Fill the frame with the leaf</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
