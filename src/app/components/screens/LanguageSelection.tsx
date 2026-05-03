import { useNavigate } from "react-router";
import { Check } from "lucide-react";
import { useState } from "react";

const languages = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు" },
];

export function LanguageSelection() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("en");

  const handleContinue = () => {
    localStorage.setItem("app_language", selected);
    navigate("/onboarding");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] flex flex-col p-6">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <h1 className="text-3xl font-bold text-white mb-2 text-center">Choose Your Language</h1>
        <p className="text-white/80 text-center mb-8">अपनी भाषा चुनें</p>

        <div className="space-y-3">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelected(lang.code)}
              className={`w-full p-5 rounded-2xl flex items-center justify-between transition-all ${
                selected === lang.code
                  ? "bg-white text-[#2E7D32] shadow-lg scale-105"
                  : "bg-white/20 text-white backdrop-blur-sm"
              }`}
            >
              <div className="text-left">
                <p className="font-semibold text-lg">{lang.nativeName}</p>
                <p className="text-sm opacity-75">{lang.name}</p>
              </div>
              {selected === lang.code && (
                <div className="w-8 h-8 bg-[#2E7D32] rounded-full flex items-center justify-center">
                  <Check className="w-5 h-5 text-white" strokeWidth={3} />
                </div>
              )}
            </button>
          ))}
        </div>

        <button
          onClick={handleContinue}
          className="mt-8 w-full py-4 bg-white text-[#2E7D32] rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-shadow"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
