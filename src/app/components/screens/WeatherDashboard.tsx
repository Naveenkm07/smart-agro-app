import { useNavigate } from "react-router";
import { CloudRain, Droplets, Wind, Sun, Cloud, CloudDrizzle, AlertTriangle, MapPin } from "lucide-react";

const forecast = [
  { day: "Today", temp: "32°C", icon: Sun, condition: "Sunny", rain: "0%", color: "text-amber-500" },
  { day: "Tomorrow", temp: "30°C", icon: Cloud, condition: "Cloudy", rain: "20%", color: "text-gray-500" },
  { day: "Wed", temp: "28°C", icon: CloudDrizzle, condition: "Light Rain", rain: "60%", color: "text-blue-500" },
  { day: "Thu", temp: "27°C", icon: CloudRain, condition: "Rain", rain: "80%", color: "text-blue-600" },
  { day: "Fri", temp: "29°C", icon: Cloud, condition: "Cloudy", rain: "30%", color: "text-gray-500" },
  { day: "Sat", temp: "31°C", icon: Sun, condition: "Sunny", rain: "10%", color: "text-amber-500" },
  { day: "Sun", temp: "32°C", icon: Sun, condition: "Clear", rain: "5%", color: "text-amber-500" },
];

const alerts = [
  { type: "warning", message: "Heavy rainfall expected on Thursday", icon: CloudRain },
  { type: "info", message: "Good time for pesticide application today", icon: Sun },
];

export function WeatherDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-sky-500 to-blue-600 text-white p-6 pb-12">
        <button onClick={() => navigate("/app")} className="mb-6 text-white/80 hover:text-white">
          ← Back
        </button>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <CloudRain className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Weather Dashboard</h1>
            <p className="text-white/90 text-sm flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              Belgaum, Karnataka
            </p>
          </div>
        </div>

        <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 border border-white/30">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white/80 text-sm mb-1">Today, April 28</p>
              <div className="flex items-baseline gap-2">
                <h2 className="text-6xl font-bold">32°C</h2>
                <Sun className="w-12 h-12" />
              </div>
              <p className="text-white/90 text-lg mt-2">Sunny & Clear</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/30">
            <div className="text-center">
              <Droplets className="w-6 h-6 mx-auto mb-1 text-white/80" />
              <p className="text-sm text-white/70">Humidity</p>
              <p className="font-bold text-lg">68%</p>
            </div>
            <div className="text-center">
              <Wind className="w-6 h-6 mx-auto mb-1 text-white/80" />
              <p className="text-sm text-white/70">Wind</p>
              <p className="font-bold text-lg">12 km/h</p>
            </div>
            <div className="text-center">
              <CloudRain className="w-6 h-6 mx-auto mb-1 text-white/80" />
              <p className="text-sm text-white/70">Rainfall</p>
              <p className="font-bold text-lg">0 mm</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-6 pb-8 space-y-4">
        {alerts.map((alert, index) => {
          const Icon = alert.icon;
          return (
            <div
              key={index}
              className={`rounded-2xl p-5 shadow-md flex items-start gap-3 ${
                alert.type === "warning"
                  ? "bg-amber-50 border border-amber-200"
                  : "bg-blue-50 border border-blue-200"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  alert.type === "warning" ? "bg-amber-100" : "bg-blue-100"
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${alert.type === "warning" ? "text-amber-600" : "text-blue-600"}`}
                />
              </div>
              <div className="flex-1 pt-1">
                <p className={`font-medium ${alert.type === "warning" ? "text-amber-900" : "text-blue-900"}`}>
                  {alert.message}
                </p>
              </div>
            </div>
          );
        })}

        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h3 className="font-bold text-gray-900 mb-4">7-Day Forecast</h3>
          <div className="space-y-3">
            {forecast.map((day, index) => {
              const Icon = day.icon;
              return (
                <div
                  key={index}
                  className={`flex items-center justify-between p-4 rounded-xl ${
                    index === 0 ? "bg-sky-50 border border-sky-200" : "bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <p className={`font-medium w-20 ${index === 0 ? "text-sky-900" : "text-gray-700"}`}>
                      {day.day}
                    </p>
                    <Icon className={`w-8 h-8 ${day.color}`} />
                    <div className="flex-1">
                      <p className={`text-sm ${index === 0 ? "text-sky-800" : "text-gray-600"}`}>
                        {day.condition}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-lg ${index === 0 ? "text-sky-900" : "text-gray-900"}`}>
                      {day.temp}
                    </p>
                    <p className="text-sm text-blue-600 flex items-center gap-1">
                      <Droplets className="w-3 h-3" />
                      {day.rain}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-md">
          <h3 className="font-bold mb-2 flex items-center gap-2">
            <Sun className="w-5 h-5" />
            Farming Advice
          </h3>
          <p className="text-sm text-white/90 mb-3">
            Ideal conditions for irrigation today. Plan to avoid watering on Thursday due to expected heavy rainfall.
          </p>
          <p className="text-xs text-white/80">Updated 2 hours ago</p>
        </div>
      </div>
    </div>
  );
}
