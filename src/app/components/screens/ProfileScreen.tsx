import { useNavigate } from "react-router";
import { User, MapPin, Sprout, Phone, ChevronRight, Settings, History, MessageSquare, HelpCircle, LogOut } from "lucide-react";

export function ProfileScreen() {
  const navigate = useNavigate();
  const userProfile = JSON.parse(localStorage.getItem("user_profile") || "{}");
  const userName = localStorage.getItem("user_name") || "Farmer";

  const menuItems = [
    { icon: Settings, label: "Settings", path: "/app/settings" },
    { icon: History, label: "My History", path: "/app/history" },
    { icon: MessageSquare, label: "Send Feedback", path: "/app/feedback" },
    { icon: HelpCircle, label: "Help & Support", path: "/app/help" },
  ];

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      localStorage.clear();
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white p-6 pb-12">
        <h1 className="text-2xl font-bold mb-8">Profile</h1>

        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm border-4 border-white/30">
            <User className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold mb-1">{userName}</h2>
          <p className="text-white/80 flex items-center gap-1">
            <Phone className="w-4 h-4" />
            +91 98765 43210
          </p>
        </div>
      </div>

      <div className="px-4 -mt-6">
        <div className="bg-white rounded-2xl p-5 shadow-md mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Farm Details</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2E7D32]/10 rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-[#2E7D32]" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-medium text-gray-900">{userProfile.location || "Not set"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2E7D32]/10 rounded-full flex items-center justify-center">
                <Sprout className="w-5 h-5 text-[#2E7D32]" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Land Size</p>
                <p className="font-medium text-gray-900">{userProfile.landSize || "0"} acres</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-6">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors ${
                  index !== menuItems.length - 1 ? "border-b border-gray-100" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-gray-600" />
                  <span className="font-medium text-gray-900">{item.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            );
          })}
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 p-4 bg-red-50 text-red-600 rounded-2xl font-medium hover:bg-red-100 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
}
