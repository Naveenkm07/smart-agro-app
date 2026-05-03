import { useNavigate } from "react-router";
import { AlertTriangle, CheckCircle, Droplets, Leaf, ShoppingBag, MapPin } from "lucide-react";

export function DiseaseResult() {
  const navigate = useNavigate();

  const result = {
    disease: "Early Blight",
    scientificName: "Alternaria solani",
    confidence: 94,
    severity: "Medium",
    affectedCrop: "Tomato",
  };

  const treatments = [
    "Remove and destroy infected leaves",
    "Apply copper-based fungicide",
    "Improve air circulation around plants",
    "Water at base, avoid wetting leaves",
    "Apply mulch to prevent soil splash",
  ];

  const products = [
    { name: "Copper Fungicide", type: "Spray", price: "₹350/L" },
    { name: "Mancozeb 75% WP", type: "Powder", price: "₹280/kg" },
    { name: "Organic Neem Oil", type: "Spray", price: "₹400/L" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-red-500 to-pink-600 text-white p-6 pb-12">
        <button onClick={() => navigate("/app")} className="mb-6 text-white/80 hover:text-white">
          ← Back to Home
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Disease Detected</h1>
            <p className="text-white/90 text-sm">Analysis complete</p>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-6 pb-8 space-y-4">
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{result.disease}</h2>
              <p className="text-sm text-gray-500 italic">{result.scientificName}</p>
            </div>
            <div className={`px-4 py-2 rounded-full text-sm font-bold ${
              result.severity === "High"
                ? "bg-red-100 text-red-700"
                : result.severity === "Medium"
                ? "bg-amber-100 text-amber-700"
                : "bg-green-100 text-green-700"
            }`}>
              {result.severity} Risk
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">AI Confidence</span>
              <span className="text-lg font-bold text-[#2E7D32]">{result.confidence}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-[#2E7D32] h-3 rounded-full transition-all"
                style={{ width: `${result.confidence}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Leaf className="w-4 h-4" />
            <span>Detected on: {result.affectedCrop}</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#2E7D32]" />
            Treatment Steps
          </h3>
          <ul className="space-y-3">
            {treatments.map((treatment, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="w-6 h-6 bg-[#2E7D32] text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {index + 1}
                </span>
                <span className="text-gray-700 pt-0.5">{treatment}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-600" />
            Recommended Products
          </h3>
          <div className="space-y-3">
            {products.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-semibold text-gray-900">{product.name}</p>
                  <p className="text-sm text-gray-500">{product.type}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#2E7D32]">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => navigate("/app/nearby-agro")}
            className="mt-4 w-full py-3 bg-[#2E7D32] text-white rounded-xl font-medium flex items-center justify-center gap-2"
          >
            <MapPin className="w-5 h-5" />
            Find Nearby Stores
          </button>
        </div>

        <div className="bg-blue-50 rounded-2xl p-5 border border-blue-200">
          <p className="font-medium text-blue-900 mb-2">💡 Prevention Tips</p>
          <p className="text-sm text-blue-800">
            Maintain proper plant spacing, rotate crops annually, and monitor plants regularly for early detection.
            Water in the morning to allow leaves to dry during the day.
          </p>
        </div>
      </div>
    </div>
  );
}
