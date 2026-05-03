import { useNavigate } from "react-router";
import { Calendar, Sprout, Droplets, Sun, Scissors } from "lucide-react";

const crops = [
  {
    name: "Rice (ಭತ್ತ)",
    season: "Kharif",
    sowing: "June - July",
    watering: "Regular flooding",
    harvesting: "October - November",
    color: "from-green-500 to-emerald-600",
  },
  {
    name: "Wheat (ಗೋಧಿ)",
    season: "Rabi",
    sowing: "November - December",
    watering: "4-5 times in season",
    harvesting: "March - April",
    color: "from-amber-500 to-orange-600",
  },
  {
    name: "Cotton (ಹತ್ತಿ)",
    season: "Kharif",
    sowing: "May - June",
    watering: "Every 10-15 days",
    harvesting: "October - January",
    color: "from-blue-500 to-cyan-600",
  },
  {
    name: "Sugarcane (ಕಬ್ಬು)",
    season: "Year-round",
    sowing: "February - March",
    watering: "Weekly",
    harvesting: "12-18 months",
    color: "from-purple-500 to-pink-600",
  },
];

export function CropCalendar() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white p-6 pb-12">
        <button onClick={() => navigate("/app")} className="mb-6 text-white/80 hover:text-white">
          ← Back
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Calendar className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Crop Calendar</h1>
        </div>
        <p className="text-white/90">Sowing and harvest timelines</p>
      </div>

      <div className="px-4 -mt-6 pb-8 space-y-4">
        {crops.map((crop, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-md">
            <div className={`inline-flex px-4 py-2 bg-gradient-to-r ${crop.color} text-white rounded-full text-sm font-medium mb-4`}>
              {crop.season}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">{crop.name}</h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Sprout className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Sowing Period</p>
                  <p className="text-base text-gray-900 font-semibold">{crop.sowing}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Droplets className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Watering Schedule</p>
                  <p className="text-base text-gray-900 font-semibold">{crop.watering}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Scissors className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Harvesting Time</p>
                  <p className="text-base text-gray-900 font-semibold">{crop.harvesting}</p>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-md flex items-center gap-4">
          <Sun className="w-12 h-12 flex-shrink-0" />
          <div>
            <h3 className="font-bold mb-1">Need Weather Info?</h3>
            <p className="text-sm text-white/90 mb-3">Check 7-day forecast and rainfall predictions</p>
            <button
              onClick={() => navigate("/app/weather")}
              className="px-5 py-2 bg-white text-blue-600 rounded-full font-medium text-sm shadow-md"
            >
              View Weather
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
