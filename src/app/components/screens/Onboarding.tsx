import { useState } from "react";
import { useNavigate } from "react-router";
import { Sparkles, CloudRain, TrendingUp, ChevronRight } from "lucide-react";

const slides = [
  {
    icon: Sparkles,
    title: "AI-Powered Farming",
    description: "Get smart crop recommendations and disease detection using advanced AI technology",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: CloudRain,
    title: "Weather & Predictions",
    description: "Real-time weather updates and accurate yield predictions for better planning",
    color: "from-blue-500 to-cyan-600",
  },
  {
    icon: TrendingUp,
    title: "Market Intelligence",
    description: "Live mandi rates and market prices to help you get the best value for your crops",
    color: "from-amber-500 to-orange-600",
  },
];

export function Onboarding() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate("/login");
    }
  };

  const handleSkip = () => {
    navigate("/login");
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="h-screen bg-white flex flex-col">
      <div className="flex justify-end p-6">
        <button
          onClick={handleSkip}
          className="text-gray-500 font-medium hover:text-gray-700"
        >
          Skip
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className={`mb-12 p-8 rounded-3xl bg-gradient-to-br ${slide.color} shadow-2xl`}>
          <Icon className="w-24 h-24 text-white" strokeWidth={1.5} />
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center px-4">
          {slide.title}
        </h2>
        <p className="text-gray-600 text-center text-lg max-w-sm px-6">
          {slide.description}
        </p>

        <div className="flex gap-2 mt-12">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? "w-8 bg-[#2E7D32]"
                  : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-6">
        <button
          onClick={handleNext}
          className="w-full py-4 bg-[#2E7D32] text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 shadow-lg hover:bg-[#1B5E20] transition-colors"
        >
          {currentSlide === slides.length - 1 ? "Get Started" : "Next"}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
