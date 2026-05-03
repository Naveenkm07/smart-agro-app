import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Sprout } from "lucide-react";

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/language");
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] flex flex-col items-center justify-center p-6">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-white opacity-30 blur-3xl rounded-full animate-pulse" />
        <div className="relative bg-white p-8 rounded-3xl shadow-2xl">
          <Sprout className="w-20 h-20 text-[#2E7D32]" strokeWidth={2} />
        </div>
      </div>

      <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">KrushikaDhara</h1>
      <p className="text-white/90 text-lg text-center max-w-xs">
        Smart Farming for Everyone
      </p>

      <div className="mt-16 flex gap-2">
        <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
        <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
        <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  );
}
