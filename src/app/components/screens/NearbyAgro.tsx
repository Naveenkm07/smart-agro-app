import { useNavigate } from "react-router";
import { MapPin, Phone, Navigation, Clock, Star } from "lucide-react";

const stores = [
  {
    name: "Green Valley Agro Center",
    distance: "1.2 km",
    rating: 4.5,
    address: "Market Road, Belgaum",
    phone: "+91 98765 43210",
    timing: "9:00 AM - 7:00 PM",
    available: true,
  },
  {
    name: "Kisan Seva Kendra",
    distance: "2.8 km",
    rating: 4.2,
    address: "Main Street, Belgaum",
    phone: "+91 98765 43211",
    timing: "8:00 AM - 8:00 PM",
    available: true,
  },
  {
    name: "Farmers Choice Store",
    distance: "3.5 km",
    rating: 4.7,
    address: "Gandhi Nagar, Belgaum",
    phone: "+91 98765 43212",
    timing: "9:30 AM - 6:30 PM",
    available: false,
  },
  {
    name: "Agro World",
    distance: "4.1 km",
    rating: 4.0,
    address: "Station Road, Belgaum",
    phone: "+91 98765 43213",
    timing: "9:00 AM - 7:00 PM",
    available: true,
  },
];

export function NearbyAgro() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-teal-500 to-cyan-600 text-white p-6 pb-12">
        <button onClick={() => navigate("/app")} className="mb-6 text-white/80 hover:text-white">
          ← Back
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <MapPin className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Nearby Agro Stores</h1>
        </div>
        <p className="text-white/90">Find fertilizers, seeds, and pesticides</p>
      </div>

      <div className="px-4 -mt-6 pb-8 space-y-4">
        {stores.map((store, index) => (
          <div key={index} className="bg-white rounded-2xl p-5 shadow-md">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">{store.name}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-medium text-gray-700">{store.rating}</span>
                  </div>
                  <span className="text-gray-300">•</span>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Navigation className="w-4 h-4" />
                    {store.distance}
                  </div>
                </div>
              </div>
              {store.available ? (
                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                  Open
                </span>
              ) : (
                <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">
                  Closed
                </span>
              )}
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-start gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{store.address}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span>{store.timing}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${store.phone}`}
                className="py-3 bg-[#2E7D32] text-white rounded-xl font-medium text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Call
              </a>
              <button className="py-3 bg-blue-500 text-white rounded-xl font-medium flex items-center justify-center gap-2">
                <Navigation className="w-4 h-4" />
                Directions
              </button>
            </div>
          </div>
        ))}

        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-md">
          <h3 className="font-bold mb-2">Can't find what you need?</h3>
          <p className="text-sm text-white/90 mb-4">
            Use voice assistant to get personalized recommendations
          </p>
          <button
            onClick={() => navigate("/app/voice-assistant")}
            className="px-5 py-2 bg-white text-emerald-600 rounded-full font-medium text-sm shadow-md"
          >
            Ask Assistant
          </button>
        </div>
      </div>
    </div>
  );
}
