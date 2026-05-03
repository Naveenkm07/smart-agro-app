import { useNavigate } from "react-router";
import { Bell, CloudRain, TrendingUp, Sparkles, Calendar, CheckCircle } from "lucide-react";
import { EmptyState } from "../shared/EmptyState";

const notifications = [
  {
    title: "Heavy Rainfall Alert",
    message: "Heavy rain expected on Thursday. Plan irrigation accordingly.",
    time: "2 hours ago",
    icon: CloudRain,
    color: "bg-blue-100 text-blue-600",
    unread: true,
  },
  {
    title: "Market Price Update",
    message: "Tomato prices increased by 12%. Good time to sell!",
    time: "5 hours ago",
    icon: TrendingUp,
    color: "bg-green-100 text-green-600",
    unread: true,
  },
  {
    title: "Crop Recommendation Ready",
    message: "Your AI crop analysis is complete. View top 3 recommendations.",
    time: "Yesterday",
    icon: Sparkles,
    color: "bg-emerald-100 text-emerald-600",
    unread: false,
  },
  {
    title: "Sowing Reminder",
    message: "Ideal time to sow wheat seeds in your region.",
    time: "2 days ago",
    icon: Calendar,
    color: "bg-amber-100 text-amber-600",
    unread: false,
  },
  {
    title: "Disease Prevention Tip",
    message: "Apply preventive fungicide before monsoon season starts.",
    time: "3 days ago",
    icon: CheckCircle,
    color: "bg-purple-100 text-purple-600",
    unread: false,
  },
];

export function NotificationsScreen() {
  const navigate = useNavigate();

  if (notifications.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <div className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white p-6">
          <button onClick={() => navigate("/app")} className="mb-6 text-white/80 hover:text-white">
            ← Back
          </button>
          <h1 className="text-2xl font-bold">Notifications</h1>
        </div>
        <EmptyState
          icon={<Bell className="w-12 h-12" />}
          title="No Notifications"
          description="You're all caught up! We'll notify you about weather alerts and market updates."
        />
      </div>
    );
  }

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white p-6 pb-12">
        <button onClick={() => navigate("/app")} className="mb-6 text-white/80 hover:text-white">
          ← Back
        </button>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm relative">
              <Bell className="w-6 h-6" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold">Notifications</h1>
          </div>
          {unreadCount > 0 && (
            <button className="text-sm text-white/80 hover:text-white">
              Mark all read
            </button>
          )}
        </div>
        <p className="text-white/90">Stay updated with alerts and reminders</p>
      </div>

      <div className="px-4 -mt-6 pb-8 space-y-3">
        {notifications.map((notification, index) => {
          const Icon = notification.icon;
          return (
            <div
              key={index}
              className={`bg-white rounded-2xl p-5 shadow-md ${
                notification.unread ? "border-l-4 border-[#2E7D32]" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 ${notification.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-gray-900">{notification.title}</h3>
                    {notification.unread && (
                      <span className="w-2 h-2 bg-[#2E7D32] rounded-full flex-shrink-0 mt-1.5" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                  <p className="text-xs text-gray-500">{notification.time}</p>
                </div>
              </div>
            </div>
          );
        })}

        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-md">
          <h3 className="font-bold mb-2">🔔 Notification Preferences</h3>
          <p className="text-sm text-white/90 mb-4">
            Customize what alerts you want to receive
          </p>
          <button
            onClick={() => navigate("/app/settings")}
            className="px-5 py-2 bg-white text-blue-600 rounded-full font-medium text-sm shadow-md"
          >
            Manage Settings
          </button>
        </div>
      </div>
    </div>
  );
}
